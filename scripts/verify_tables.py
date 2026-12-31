"""Compare four published views against pinned aggregate tables. No source code is fetched."""

import csv
import io
import json
from pathlib import Path
import re
import subprocess
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
GYM = 'OATML-Markslab/ProteinGym/144fe22b07dfaeec2b366f2346203a9838a55b4c'
RNA = 'MarksLab-DasLab/RNAGym/f765f765fb127b877ee88fde45f798792d24c8ed'
PATH = 'bifold-pathomics/PathoROB/901c0ed3cc11399a455e026bc2208e00799f9c79'
SUPER = GYM + '/benchmarks/DMS_supervised/substitutions/Spearman/'
GYM_TABLE = SUPER + 'Summary_performance_DMS_substitutions_Spearman.csv'
RNA_TABLE = RNA + '/leaderboard/3d/leaderboard.csv'
ROB_TABLE = PATH + '/README.md'


def read(path):
    with urlopen('https://raw.githubusercontent.com/' + path, timeout=35) as response:
        return response.read().decode('utf-8-sig')


def records(path):
    return list(csv.DictReader(io.StringIO(read(path))))


def check(condition, message):
    if not condition:
        raise ValueError(message)


def extract():
    cross = records(GYM_TABLE)
    assays = records(SUPER + 'DMS_substitutions_Spearman_DMS_level.csv')
    check(len(cross) == 11 and len({r['DMS_id'] for r in assays}) == len(assays) == 217,
          'Unexpected ProteinGym population')
    output = {'gymcv': [], 'rnamono': [], 'rnamulti': [], 'pathorob': []}
    for r in cross:
        name = r['Model_name']
        values = [float(x[name]) for x in assays]
        check(len(values) == 217 and all(-1 <= v <= 1 for v in values), name)
        scores = [float(r['Average_Spearman' + suffix]) for suffix in
                  ('', '_fold_random_5', '_fold_modulo_5', '_fold_contiguous_5')]
        check(abs(scores[0] - sum(scores[1:]) / 3) <= 0.001001, name)
        output['gymcv'].append([name, r['Model type'], *scores])

    # The upstream protocol notes a later cutoff for Boltz-2 on both pools.
    structure = records(RNA_TABLE)
    for dataset, key, n, clusters, entries in [
        ('monomer', 'rnamono', 967, 175, 9), ('multimer', 'rnamulti', 455, 190, 6)
    ]:
        rows = [r for r in structure if r['dataset'] == dataset]
        check(len(rows) == entries and sum(r['model'] == 'Boltz-2' for r in rows) == 1, dataset)
        for r in rows:
            check((int(r['samples']), int(r['clusters'])) == (n, clusters), dataset)
            if r['model'] != 'Boltz-2':
                output[key].append([r['model'], f"{r['completed']}/{n}",
                                    float(r['delta_tm']), float(r['tm_score'])])

    table = read(ROB_TABLE).split('## Leaderboard: Robustness Index')[1].split('Results for models')[0]
    check('TCGA 2x2' in table and 'Camelyon' in table and 'Tolkach ESCA' in table, 'PathoROB columns')
    entries = [line for line in table.splitlines() if re.match(r'^\|\s*\d+\s*\|', line)]
    check(len(entries) == 27 and sum('<sup>' in line for line in entries) == 7, 'PathoROB scope')
    for line in entries:
        if '<sup>' in line:
            continue
        _, name, tissue, lymph, esca, mean = [s.strip() for s in line.strip('|').split('|')]
        scores = list(map(float, [mean, tissue, lymph, esca]))
        check(abs(scores[0] - sum(scores[1:]) / 3) <= 0.001001, name)
        output['pathorob'].append([name, '', *scores])
    return output


def main():
    expected = extract()
    js = "require('./site/data.js'); require('./site/catalog.js'); console.log(JSON.stringify(globalThis.BioModelIndex.boards))"
    boards = json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))
    for key, rows in expected.items():
        actual = boards[key]
        path = {'gymcv': GYM_TABLE, 'pathorob': ROB_TABLE}.get(key, RNA_TABLE)
        owner, repo, rest = path.split('/', 2)
        url = f'https://github.com/{owner}/{repo}/blob/{rest}'
        check(actual['url'].split('#')[0] == url, key + ' source differs')
        check(actual['rows'] == rows, key + ' score, order or context differs from source')
        print(f"{key}: {len(rows)} entries, {sum(len(row)-2 for row in rows)} scores verified")


if __name__ == '__main__':
    main()
