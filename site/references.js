{
  const citations = {
    'FoldBench v1': [
      'Benchmarking all-atom biomolecular structure prediction with FoldBench',
      'Nature Communications · 2025',
      'https://doi.org/10.1038/s41467-025-67127-3',
    ],
    ProteinGym: [
      'ProteinGym: Large-Scale Benchmarks for Protein Fitness Prediction and Design',
      'NeurIPS · 2023',
      'https://papers.nips.cc/paper/2023/file/cac723e5ff29f65e3fcbb0739ae91bee-Paper-Datasets_and_Benchmarks.pdf',
    ],
    GENEB: [
      'GENEB: Why Genomic Models Are Hard to Compare',
      'ICML · 2026',
      'https://proceedings.mlr.press/v306/ledneva26b.html',
    ],
    mRNABench: [
      'mRNABench: A curated benchmark for mature mRNA property and function prediction',
      'bioRxiv · 2025',
      'https://doi.org/10.1101/2025.07.05.662870',
    ],
    'Open Problems': [
      'Defining and benchmarking open problems in single-cell analysis',
      'Nature Biotechnology',
      'https://doi.org/10.1038/s41587-025-02694-w',
    ],
    'TDC ADMET': [
      'Therapeutics Data Commons: Machine Learning Datasets and Tasks for Drug Discovery and Development',
      'Huang et al. · 2021',
      'https://arxiv.org/abs/2102.09548',
    ],
    'HEST-Benchmark': [
      'HEST-1k: A Dataset for Spatial Transcriptomics and Histology Image Analysis',
      'NeurIPS · 2024',
      'https://arxiv.org/abs/2406.16192',
    ],
    'RNAGym v0.2': [
      'RNAGym: Large-scale Benchmarks for RNA Fitness and Structure Prediction',
      'bioRxiv · 2025',
      'https://doi.org/10.1101/2025.06.16.660049',
    ],
    PathoROB: [
      'Towards robust foundation models for digital pathology',
      'Nature Communications · 2026',
      'https://doi.org/10.1038/s41467-026-73923-2',
    ],
    'Cai et al.': [
      'Experimental design and scoring shape model rankings across biological AI benchmarks',
      'arXiv · 2026 · Preprint',
      'https://arxiv.org/abs/2612.40659',
    ],
  };
  const tasks = {
    fold: [
      'Predict the structure of a protein complex',
      '预测蛋白质复合物结构',
      'PPI DockQ Protein–Protein Protein–Ligand Antibody Antigen assembly folding binding 蛋白互作 配体 抗体 抗原 复合物 结合',
    ],
    gym: [
      'Predict the effect of protein mutations',
      '预测氨基酸突变对蛋白质的影响',
      'fitness mutation DMS stability variant substitutions single multiple mutants epistasis 适应度 变异 稳定性 热稳定性 单突变 多突变',
    ],
    monomer: [
      'Predict an RNA or DNA structure',
      '预测 RNA 或 DNA 单体结构',
      'nucleic acid lddt 核酸',
    ],
    runtime: [
      'Check how long a folding run takes',
      '了解结构预测运行耗时',
      'time speed GPU runtime inference 时间 速度 成本',
    ],
    geneb: [
      'Classify genomic sequences with limited labels',
      '比较不同标注量下的基因组分类',
      'DNA genome foundation models few shot 基因 少样本 基础模型',
    ],
    mrna: [
      'Predict properties of mature mRNA',
      '预测成熟 mRNA 属性',
      'transcript translation stability 核糖核酸 翻译 稳定性',
    ],
    cellmse: [
      'Denoise single-cell expression data',
      '对单细胞表达数据去噪',
      'scRNA-seq transcriptomics gene 基因 测序 转录组',
    ],
    celltime: ['Compare denoising runtimes', '比较单细胞去噪耗时', 'time speed scRNA'],
    cellram: ['Compare memory use in denoising', '比较单细胞去噪内存', 'RAM scRNA resource'],
    hia: [
      'Estimate intestinal absorption',
      '评估小分子的肠道吸收',
      'hia small molecule ADMET 药物 药代动力学',
    ],
    pgp: [
      'Identify P-glycoprotein inhibitors',
      '预测 P 糖蛋白抑制作用',
      'inhibitor small molecule ADMET 药物',
    ],
    caco: [
      'Estimate membrane permeability',
      '估计小分子的膜通透性',
      'caco-2 permeability small molecule ADMET 药物',
    ],
    hest: [
      'Predict gene expression from tissue images',
      '用组织图像预测基因表达',
      'histology spatial transcriptomics pathology 空间转录组 病理',
    ],
    gymcv: [
      'Compare supervised mutation scores across splits',
      '比较监督学习下不同划分的突变预测',
      'supervised substitution ProteinGym split Kermut ProteinNPT cross-validation DMS 突变 划分 五折 蛋白质',
    ],
    rnamono: [
      'Predict a single RNA fold',
      '预测 RNA 单体的三维结构',
      'RNA3DB 3D folding tertiary monomer TM ΔTM 单链 三级结构 核酸',
    ],
    rnamulti: [
      'Predict RNA folds in a multimer',
      '预测多聚体中的 RNA 链结构',
      'RNA3DB 3D folding tertiary complex multimer TM ΔTM 多链 三级结构 复合物',
    ],
    pathorob: [
      'Check whether tissue embeddings reflect the medical center',
      '检查组织表征是否受医疗中心差异影响',
      'PathoROB histology robustness center confounding bias shortcut pathology 稳健性 跨医院 偏差 捷径 病理 组织',
    ],
  };
  const directory = [
    [
      'RewireBio',
      'Cross-study evidence and disagreements',
      '跨论文结果与分歧',
      'https://benchmarks.rewirebio.io/',
    ],
    [
      'RewireBio · GitHub',
      'Open repositories',
      '开放仓库',
      'https://github.com/orgs/rewire-bio/repositories',
    ],
    ['Bio.rodeo', 'Biological model discovery', '生物模型检索', 'https://bio.rodeo/'],
    [
      'Aliquome',
      'Published benchmark tables',
      '论文评测汇总',
      'https://aliquome.github.io/benchmarks/',
    ],
    ['CASP', 'Blind protein structure assessment', '盲测结构评估', 'https://predictioncenter.org/'],
    ['CAMEO', 'Continuous structural evaluation', '持续结构评测', 'https://www.cameo3d.org/'],
    ['PINDER', 'Protein pairs and docking', '蛋白互作与对接', 'https://www.pinder.sh/'],
    ['PLINDER', 'Protein–ligand evaluation', '蛋白质与配体评估', 'https://www.plinder.sh/'],
    ['ProteinGym', 'Variant effects', '突变效应', 'https://proteingym.org/benchmarks'],
    ['RNAGym', 'RNA fitness and structure', 'RNA 适应度与结构', 'https://rnagym.org/'],
    [
      'Nucleotide Transformer',
      'DNA sequence classification',
      'DNA 序列分类',
      'https://huggingface.co/spaces/InstaDeepAI/nucleotide_transformer_benchmark',
    ],
    [
      'GENEB',
      'Genomics by data regime',
      '不同数据规模下的基因组榜单',
      'https://huggingface.co/spaces/darlednik/geneb-leaderboard',
    ],
    [
      'Virtual Cell Challenge',
      'Cellular response benchmarks',
      '细胞响应评测',
      'https://virtualcellchallenge.org/',
    ],
    ['Open Problems', 'Single-cell methods', '单细胞方法', 'https://openproblems.bio/'],
    [
      'scIB',
      'Single-cell integration',
      '单细胞整合',
      'https://theislab.github.io/scib-reproducibility/',
    ],
    [
      'TDC',
      'Small molecule endpoints',
      '小分子终点',
      'https://tdcommons.ai/benchmark/admet_group/overview/',
    ],
    [
      'Artificial Analysis',
      'AI performance, speed and price',
      '模型性能、速度和价格',
      'https://artificialanalysis.ai/',
    ],
    ['HELM', 'Multi-metric evaluation', '多指标评测', 'https://crfm.stanford.edu/helm/'],
    ['Epoch AI', 'Model capability trends', '模型能力趋势', 'https://epoch.ai/benchmarks'],
    ['Arena', 'Human preferences', '人类偏好', 'https://arena.ai/leaderboard'],
    ['LLM Stats', 'Model comparisons', '模型对比', 'https://llm-stats.com/'],
  ];

  Object.assign(globalThis.BioModelIndex, { citations, tasks, directory });
}
