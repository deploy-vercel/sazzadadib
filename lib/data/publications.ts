// lib/data/publications.ts
// Titles, authors, venues and every number below are taken from the papers themselves.

import type { Publication } from '../types';

/** How the author is printed on the papers; used to mark the name in author lists. */
export const OWN_NAME = 'Md. Sazzad Hossain Adib';

export const publicationsData: Publication[] = [
  {
    id: 'dugo-2026',
    shortTitle: 'DUGO',
    title:
      'DUGO: Dual-Scale Gaussian Memory for Online Temporal Action Localization in Egocentric Procedural Videos',
    authors: [
      'Mohammed Aman Bhuiyan',
      OWN_NAME,
      'Samiul Basir Bhuiyan',
      'Mir Faiyaz Hossain',
      'Syed Mohammed Shamsul Islam',
      'Md Zakir Hossain',
      'Shafin Rahman',
    ],
    venue: 'IEEE BigData 2026',
    year: 2026,
    posted: '2026-10-30',
    status: 'accepted',
    thread: 'video',
    summary:
      'Finds where actions begin and end in first-person video as it streams, with no access to future frames. It reads local motion and long-range context together, and keeps a memory of past actions as Gaussian distributions rather than fixed vectors.',
    abstract:
      'Online temporal action localization (OnTAL) detects and localizes action instances in untrimmed streaming video, in real time and without access to future frames. DUGO models local motion dynamics and long-range temporal dependencies together through a Dual-Scale Temporal Encoder, which pairs depth-wise local representations with global self-attention. A Gaussian Memory Bank represents action memory as stochastic, input-conditioned Gaussian prototypes, applied through gated cross-attention. Experiments on procedural egocentric datasets (EGTEA, EPIC-Kitchens-100) show state-of-the-art performance, with substantial improvements on non-egocentric benchmarks such as MUSES.',
    result: {
      title: 'Average mAP on EGTEA',
      caption: 'Mean average precision in percent, averaged over tIoU 0.1 to 0.5. Higher is better.',
      rows: [
        { label: 'DUGO', value: 24.3, own: true },
        { label: 'HAT', value: 21.5 },
        { label: 'OAT', value: 19.6 },
        { label: 'MATR', value: 15.6 },
      ],
    },
    arxiv: { id: '2610.41402', primaryClass: 'cs.CV' },
    links: {
      arxiv: 'https://arxiv.org/abs/2610.41402',
      project: 'https://aman554-eq.github.io/DUGO',
    },
  },
  {
    id: 'z-pruner-2025',
    shortTitle: 'Z-Pruner',
    title: 'Z-Pruner: Post-Training Pruning of Large Language Models for Efficiency without Retraining',
    authors: [
      'Samiul Basir Bhuiyan',
      OWN_NAME,
      'Mohammed Aman Bhuiyan',
      'Muhammad Rafsan Kabir',
      'Moshiur Farazi',
      'Shafin Rahman',
      'Nabeel Mohammed',
    ],
    venue: 'IEEE AICCSA 2025',
    year: 2025,
    posted: '2025-08-18',
    status: 'accepted',
    thread: 'efficiency',
    summary:
      'Removes half the weights of a large language model after training and never retrains it. Each weight is scored by how far it stands out in its row and column, and the lowest-scoring ones are set to zero.',
    abstract:
      'Z-Pruner is a post-training pruning method that reduces the size and inference latency of large language models without retraining. It addresses the cost of deploying LLMs by strategically removing redundant parameters while preserving model performance. Evaluated on LLaMA-2, LLaMA-3 and OPT, it achieves the lowest perplexity scores and the highest overall average score for zero-shot accuracy, surpassing state-of-the-art pruning methods that require intensive weight updates.',
    result: {
      title: 'Perplexity of LLaMA-2 7B with half its weights removed',
      caption: 'WikiText-2, 50% unstructured sparsity. Lower is better.',
      rows: [
        { label: 'Z-Pruner', value: 6.74, own: true },
        { label: 'RIA', value: 6.81 },
        { label: 'SparseGPT', value: 7.01 },
        { label: 'Wanda', value: 7.76 },
      ],
    },
    arxiv: { id: '2508.15828', primaryClass: 'cs.LG' },
    links: {
      arxiv: 'https://arxiv.org/abs/2508.15828',
      github: 'https://github.com/sazzadadib/Z-Pruner',
    },
  },
  {
    id: 'bangla-whisperdiar-2026',
    shortTitle: 'Bangla-WhisperDiar',
    title:
      'Bangla-WhisperDiar: Fine-Tuning Whisper and PyAnnote for Bangla Long-Form Speech Recognition and Speaker Diarization',
    authors: [
      'Mohammed Aman Bhuiyan',
      OWN_NAME,
      'Samiul Basir Bhuiyan',
      'Amit Chakraborty',
      'Aritra Islam Saswato',
      'Ahmed Faizul Haque Dhrubo',
      'Mohammad Ashrafuzzaman Khan',
    ],
    venue: 'arXiv preprint',
    year: 2026,
    posted: '2026-05-06',
    status: 'under-review',
    thread: 'speech',
    summary:
      'Transcribes long Bangla recordings and works out who is speaking when. Whisper is fine-tuned for the words, and the segmentation model inside PyAnnote for the speakers.',
    abstract:
      'Fine-tunes Whisper for long-form Bangla speech recognition and the segmentation model of PyAnnote for speaker diarization, tackling diverse acoustic conditions and speaker variability in real-world recordings. It reaches a word error rate of 0.2441 and a diarization error rate of 0.2392 on the test set, a notable improvement over the pretrained baselines.',
    result: {
      title: 'Word error rate on long-form Bangla',
      caption: 'Percent of words transcribed wrongly. Lower is better.',
      unit: '%',
      rows: [
        { label: 'Bangla-WhisperDiar', value: 24.41, own: true },
        { label: 'Tugstugi, LoRA fine-tuned', value: 31.32 },
        { label: 'Tugstugi, pretrained', value: 34.07 },
        { label: 'HisabTitu-BN', value: 50.67 },
      ],
    },
    arxiv: { id: '2605.08214', primaryClass: 'cs.SD' },
    links: {
      arxiv: 'https://arxiv.org/abs/2605.08214',
      github: 'https://github.com/sazzadadib/BitwiseMind_DL_Sprint_4.0',
    },
  },
  {
    id: 'reg2bangla-2026',
    shortTitle: 'Reg2Bangla',
    title: 'Reg2Bangla: An End-to-End Regional Speech Standardization',
    authors: [
      'Samiul Basir Bhuiyan',
      OWN_NAME,
      'Mohammed Aman Bhuiyan',
      'Amit Chakraborty',
      'Aritra Islam Saswato',
      'Ahmed Faizul Haque Dhrubo',
      'Mohammad Ashrafuzzaman Khan',
      'Mohammad Abdul Qayum',
    ],
    venue: 'Research Square preprint',
    year: 2026,
    posted: '2026-03-17',
    status: 'under-review',
    thread: 'speech',
    summary:
      'Listens to twenty regional Bangladeshi dialects and writes standard Bangla. Recognition and standardization happen in one step, in a Whisper model fine-tuned on 3,350 dialect recordings.',
    abstract:
      'Fine-tunes a Whisper-based speech recognition model on 3,350 dialectal recordings to transcribe twenty regional Bangladeshi dialects into standard Bangla text, with KenLM post-processing and KV-cache optimization for faster inference. It performs strongly despite substantial variation in pronunciation and vocabulary across dialects.',
    result: {
      title: 'Similarity to the reference transcript, by stage',
      caption: 'Normalized Levenshtein similarity on the validation set. Higher is better.',
      rows: [
        { label: 'Whisper-medium, dialects and augmentation', value: 0.931, own: true },
        { label: 'The same, with KenLM post-processing', value: 0.915 },
        { label: 'Whisper-medium, fine-tuned on dialects', value: 0.913 },
        { label: 'Whisper-medium, baseline', value: 0.884 },
        { label: 'Whisper-small, fine-tuned', value: 0.847 },
      ],
    },
    links: {
      doi: 'https://doi.org/10.21203/rs.3.rs-9118485/v2',
      pdf: 'https://assets-eu.researchsquare.com/files/rs-9118485/v2_covered_c0b1b319-eeb1-46da-ab5f-4a946f98ed2c.pdf?c=1779889776',
      github: 'https://github.com/sazzadadib/shobdotori-bangla-dialect-ai-televerse',
    },
  },
];
