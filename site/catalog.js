{
  const DATA = globalThis.BioModelIndex.data;
  /* Source-level snapshots. Each row is [model, context, ...values] in the metric order below. */
  const domains = {
    protein: ['Proteins', '蛋白质'],
    dna: ['DNA', 'DNA'],
    rna: ['RNA', 'RNA'],
    cell: ['Single Cell', '单细胞'],
    drug: ['Small Molecules', '小分子'],
    path: ['Pathology', '病理学'],
  };
  const foldURL = 'https://github.com/BEAM-Labs/FoldBench#-leaderboard';
  const gymURL =
    'https://github.com/OATML-Markslab/ProteinGym/blob/144fe22b07dfaeec2b366f2346203a9838a55b4c/benchmarks/DMS_zero_shot/substitutions/Spearman/Summary_performance_DMS_substitutions_Spearman.csv';
  const ntURL =
    'https://huggingface.co/spaces/darlednik/geneb-leaderboard/blob/3989f46a392e2a935c12ccaf9fbc4ba62bfa7ad9/leaderboard.json';
  const opURL =
    'https://github.com/openproblems-bio/website/blob/76ce7f288da591b1b19c32cbfe8ce50bc3706ece/results/denoising/data/results.json';
  const caiURL = 'https://arxiv.org/pdf/2612.40659#page=31';
  const tdcURL = 'https://tdcommons.ai/benchmark/admet_group/';
  const folds = [
    ['AlphaFold 3', 'Google DeepMind', 72.93, 47.9, 64.9, 62.32, 79.18, 0.61, 0.53],
    ['Boltz-1', 'MIT', 68.25, 33.54, 55.04, 56.9, 70.97, 0.44, 0.34],
    ['Chai-1', 'Chai Discovery', 68.53, 23.64, 51.23, 50.91, 69.97, 0.49, 0.46],
    ['HelixFold 3', 'Baidu', 66.27, 28.4, 51.82, 48.28, 50, 0.55, 0.29],
    ['Protenix', 'ByteDance', 68.18, 34.13, 50.7, 44.78, 68.39, 0.59, 0.44],
    ['OpenFold 3 Preview', 'OpenFold', 69.96, 28.83, 44.49, 18.84, 5.88, 0.63, 0.51],
  ];
  const boards = {
    fold: {
      group: 'protein',
      source: 'FoldBench v1',
      url: foldURL,
      unit: '%',
      digits: 2,
      title: ['Protein structure prediction', '蛋白质结构预测'],
      metric: ['Interface success rate', '界面预测成功率'],
      meta: [
        'Full test set · Targets released after January 2023',
        '完整测试集 · 2023 年 1 月后发布的目标',
      ],
      labels: [
        ['Protein–Protein', '蛋白质–蛋白质'],
        ['Antibody–Antigen', '抗体–抗原'],
        ['Protein–Ligand', '蛋白质–配体'],
        ['Protein–RNA', '蛋白质–RNA'],
        ['Protein–DNA', '蛋白质–DNA'],
      ],
      rows: folds.map((r) => r.slice(0, 7)),
      note: [
        'The original v1 table reports 279 protein pairs, 172 antibody interfaces, 558 ligand interfaces, 70 RNA interfaces and 330 DNA interfaces. A higher percentage means more successful predictions within that task. Protein and nucleic acid interfaces use a DockQ threshold of 0.23. Ligands use a separate RMSD and lDDT-PLI criterion. Each model has its own input pipeline. The table does not compare current releases or a fixed GPU budget.',
        'v1 表列出 279 个蛋白质对、172 个抗体界面、558 个配体界面、70 个 RNA 界面和 330 个 DNA 界面。数值为各自任务的成功比例。蛋白质和核酸界面使用 0.23 的 DockQ 阈值，配体另用 RMSD 和 lDDT-PLI 判据。各模型的输入流程不同，结果限于表中版本，未统一 GPU 预算。',
      ],
    },
    gym: {
      group: 'protein',
      source: 'ProteinGym',
      url: gymURL,
      digits: 3,
      title: ['Variant effects', '突变效应'],
      metric: ['Spearman correlation', 'Spearman 秩相关'],
      meta: ['Zero-shot substitutions · DMS', '零样本氨基酸替换 · 深度突变扫描'],
      labels: [
        ['Average', '平均'],
        ['Activity', '活性'],
        ['Stability', '稳定性'],
        ['Binding', '结合'],
        ['Expression', '表达'],
        ['Fitness', '适应度'],
        ['Single', '单突变'],
        ['Double', '双突变'],
        ['Triple', '三突变'],
        ['Four', '四突变'],
        ['Five or more', '五个及以上'],
      ],
      rows: DATA.gym.map(([m, t, a, b, c, d, e, f, ...v]) => [m, t, a, b, f, c, d, e, ...v]),
      note: [
        'The official summary covers 97 entries in this snapshot. Average is the reported aggregate. Mutation depth counts substitutions per variant. It does not isolate epistasis. Rounded scores may tie. The separate reliability study used 96 entrants and a different analysis, so its uncertainty estimates cannot be transferred to each row here.',
        '此版官方汇总有 97 个条目，平均值沿用官方结果。突变深度按替换数划分，不能单独衡量上位性。显示精度可能导致并列。可靠性论文分析了 96 个条目，不能直接套用其不确定性。',
      ],
    },
    monomer: {
      group: 'protein',
      source: 'FoldBench v1',
      url: foldURL,
      digits: 2,
      title: ['Nucleic acid monomers', '核酸单体结构'],
      metric: ['lDDT score', 'lDDT 分数'],
      meta: ['15 RNA and 14 DNA monomers', '15 个 RNA 单体和 14 个 DNA 单体'],
      labels: [
        ['RNA monomer', 'RNA 单体'],
        ['DNA monomer', 'DNA 单体'],
      ],
      rows: folds.map((r) => [r[0], r[1], ...r.slice(7)]),
      note: [
        'Local distance difference test scores for nucleic acid monomers in the full v1 set. Small target counts limit precision. These values are on a different scale from interface success rates.',
        'v1 全集核酸单体局部距离差异分数。目标数较少，精度有限，与界面成功率的量纲不同。',
      ],
    },
    runtime: {
      group: 'protein',
      source: 'BioTender',
      url: 'https://github.com/BioTender-max/protein-folding-benchmark',
      title: ['Folding runtime', '折叠耗时'],
      meta: ['50 CAMEO targets · Third-party study', '50 个 CAMEO 目标 · 第三方研究'],
      metric: ['Mean time per target', '平均每个目标耗时'],
      labels: [['Time', '耗时']],
      unit: ' s',
      digits: 0,
      lower: true,
      rows: [
        ['Chai-1', '47/50', 306],
        ['Boltz-2', '37/50', 389],
        ['ESMCFold2-Fast', '36/50', 50],
        ['ESMCFold2', '34/50', 132],
      ],
      note: [
        'Published mean seconds in BioTender’s four-model evaluation. The fraction under each model shows successful runs, not a structural quality threshold. Failures and varying targets limit the comparison. The source does not give a matched 800-residue B200 price or VRAM profile.',
        'BioTender 四模型评测中的平均秒数。名称下方为成功完成的次数，不代表达到结构质量阈值。失败率和目标差异会影响比较。没有 800 残基同卡 B200 的价格或显存对照。',
      ],
    },
    geneb: {
      group: 'dna',
      source: 'GENEB',
      url: ntURL,
      title: ['Genome classification', '基因组分类'],
      metric: ['Macro MCC', '宏平均 MCC'],
      meta: ['40 original models · 100 tasks', '40 个原论文模型 · 100 个任务'],
      digits: 3,
      labels: [
        ['Full data', '全部数据'],
        ['10-shot', '10 样本'],
        ['1-shot', '1 样本'],
      ],
      rows: DATA.dna,
      note: [
        'Official entries only. The source macro Matthews correlation coefficient gives equal weight to categories. Each column uses a different amount of labeled data with frozen embeddings. Model sizes follow the registry in millions of parameters.',
        '只列原论文条目，宏平均 Matthews 相关系数对类别等权。每列使用不同数量的标签和冻结嵌入。参数量取自榜单，M 表示百万。',
      ],
    },
    mrna: {
      group: 'rna',
      source: 'mRNABench',
      url: 'https://taykhoomdalal.github.io/mRNABench/',
      title: ['mRNA representation', 'mRNA 表征'],
      metric: ['Mean z-score', '平均 z 分数'],
      meta: ['Published top 10 · 11 source datasets', '原榜单前十 · 11 个来源数据集'],
      digits: 2,
      labels: [
        ['Overall', '综合'],
        ['Classification', '分类'],
        ['Regression', '回归'],
        ['Multilabel', '多标签'],
      ],
      rows: DATA.rna.map(([m, f, c, l, r, a]) => [m, f, a, c, r, l]),
      note: [
        'The ten entries from the published summary, selected by overall mean standardized score with default splits and ten seeds. Rankings on individual metrics are within this subset. The authors flag validation-based selection of the Orthrus variant.',
        '按默认划分和十个种子的平均标准化得分选出前十。分项名次仅在该子集内计算。作者指出 Orthrus 变体曾依照验证结果选择。',
      ],
    },
    ...Object.fromEntries(
      ['cellmse', 'celltime', 'cellram'].map((key, i) => [
        key,
        {
          group: 'cell',
          url: opURL,
          source: 'Open Problems',
          lower: true,
          digits: [4, 0, 0][i],
          unit: ['', ' s', ' MB'][i],
          title: [
            ['RNA denoising', 'RNA 去噪'],
            ['Denoising runtime', '去噪耗时'],
            ['Denoising memory', '去噪内存'],
          ][i],
          metric: [
            ['Mean squared error', '均方误差'],
            ['Recorded duration', '记录时长'],
            ['Peak memory', '峰值内存'],
          ][i],
          labels: [
            ['Pancreas', '胰腺'],
            ['PBMC', 'PBMC'],
            ['TMS lung', 'TMS 肺'],
          ],
          meta: ['11 methods · 3 datasets', '11 种方法 · 3 个数据集'],
          rows: DATA.cell.map((r) => [r[0], r[1], ...r.slice(2 + i * 3, 5 + i * 3)]),
          note: [
            'Open Problems denoising records, excluding the two reference controls. TMS lung denotes the random lung subset of Tabula Muris Senis. Time and memory come from job resource logs, including overhead. Peak memory is not GPU VRAM. Compare within each dataset.',
            'Open Problems 去噪任务记录，排除两个参照。TMS 肺为 Tabula Muris Senis 肺部随机子集。耗时和内存来自作业日志，含额外开销。峰值内存并非 GPU 显存，限同一数据集比较。',
          ],
        },
      ]),
    ),
    ...Object.fromEntries(
      ['hia', 'pgp', 'caco'].map((key, i) => [
        key,
        {
          group: 'drug',
          source: 'TDC ADMET',
          url: tdcURL + ['02hia/', '03pgp/', '01caco2/'][i],
          title: [
            ['Intestinal absorption', '肠道吸收'],
            ['P-glycoprotein', 'P 糖蛋白'],
            ['Caco-2 permeability', 'Caco-2 渗透性'],
          ][i],
          metric: i === 2 ? ['Mean absolute error', '平均绝对误差'] : ['AUROC', 'AUROC'],
          labels: [[i === 2 ? 'MAE' : 'AUROC', i === 2 ? 'MAE' : 'AUROC']],
          lower: i === 2,
          digits: 3,
          meta: [
            ['HIA Hou · 578 compounds', 'HIA Hou · 578 个化合物'],
            ['Pgp Broccatelli · 1,212 compounds', 'Pgp Broccatelli · 1,212 个化合物'],
            ['Caco2 Wang · 906 compounds', 'Caco2 Wang · 906 个化合物'],
          ][i],
          rows: DATA.admet[[1, 2, 0][i]].map(([m, v, s]) => [m, '± ' + s.toFixed(3), v]),
          note: [
            'Official scaffold split. The number below each model reproduces the reported ± term. It is not a confidence interval for the difference between two models. The endpoints use different units, so each has its own leaderboard.',
            '官方分子骨架划分。模型名称下保留原表的 ± 数值，不代表模型间差异的置信区间。每个终点独立排名。',
          ],
        },
      ]),
    ),
    hest: {
      group: 'path',
      source: 'HEST-Benchmark',
      url: 'https://github.com/mahmoodlab/HEST#hest-benchmark',
      title: ['Spatial gene expression', '空间基因表达'],
      metric: ['Pearson correlation', 'Pearson 相关系数'],
      digits: 4,
      meta: ['9 tissue tasks · PCA and ridge regression', '9 个组织任务 · PCA 与岭回归'],
      rows: DATA.hest,
      labels: [
        ['Average', '平均'],
        'IDC',
        'PRAD',
        'PAAD',
        'SKCM',
        'COAD',
        'READ',
        'CCRCC',
        'LUNG',
        'LYMPH_IDC',
      ],
      note: [
        'Expression prediction from tissue image features. Reported correlations use 256 principal components and a ridge readout. The table includes 26 entries with the ResNet50 reference. The overall column is the published average.',
        '从组织图像特征预测表达量。使用 256 个主成分和岭回归。含 ResNet50 参照共 26 个条目，平均值沿用原表。',
      ],
    },
  };
  const resolution = [
    ['ProteinGym · Zero-shot', 'Fisher z', 186, 0.0051, 0.017, 2, 2, 96],
    ['ProteinGym · Supervised', 'Fisher z', 186, 0.068, 0.019, 5, 1, 11],
    ['CASP14', 'GDT_TS', 64, 21, 3, 1, 1, 97],
    ['CASP15', 'GDT_TS', 77, 0.14, 1.6, 0, 14, 79],
    ['CASP16', 'GDT_TS', 58, 0.014, 0.25, 0, 25, 40],
    ['CASP17', 'GDT_TS', 23, 0.25, 0.36, 0, 50, 57],
    ['Open Problems · Batch integration', 'Scaled', 74, 0.00026, 0.052, 0, 8, 19],
    ['Open Problems · Denoising', 'Scaled', 6, 0.00028, 0.00082, 2, 2, 11],
    ['Open Problems · Dimensionality reduction', 'Scaled', 33, 0.05, 0.046, 1, 5, 23],
    ['Open Problems · Label projection', 'Scaled', 24, 0.012, 0.024, 2, 4, 16],
    ['Open Problems · Spatial decomposition', 'Scaled', 7, 0.00021, 0.0014, 1, 4, 13],
    ['Open Problems · Spatially variable genes', 'Scaled', 50, 0.1, 0.061, 4, 1, 14],
    ['Nucleotide Transformer', 'MCC', 18, 0.0018, 0.0048, 1, 4, 15],
    ['HEST', 'Fisher z', 9, 0.0028, 0.021, 0, 3, 26],
    ['TDC ADMET · Complete', 'z-score', 22, 0.17, 0.13, 3, 1, 14],
    ['TDC ADMET · Expanded', 'z-score', 21, 0.015, 0.3, 0, 2, 17],
  ];

  Object.assign(globalThis.BioModelIndex, { boards, domains, caiURL, resolution });
}
