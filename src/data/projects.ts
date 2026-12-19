// Project data for the Projects section (main page) and the detail pages at /projects/[slug]/.
// To add a project: append an entry below. Entries with `sections` get their own detail page;
// entries without `sections` render as a summary card only.

export type ProjectCategory = "Research" | "Industry" | "Ongoing";

export type Figure = {
  src: string;
  caption: string;
  /** Narrow figures render at reduced width on desktop. */
  narrow?: boolean;
};

export type Section = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  figures?: Figure[];
};

export type Highlight = { value: string; label: string };

export type Project = {
  slug: string;
  category: ProjectCategory;
  title: string;
  subtitle?: string;
  period: string;
  role: string;
  partner?: string;
  status?: string;
  summary: string;
  tags: string[];
  thumbnail?: string;
  highlights?: Highlight[];
  sections?: Section[];
  links?: { label: string; href: string }[];
  /** true: detail page is linked only from Selected Papers, not listed in the Projects grid. */
  publicationOnly?: boolean;
};

export const PROJECTS: Project[] = [
  // ---------------------------------------------------------------- Research
  {
    slug: "mobile-dit",
    category: "Research",
    title: "Lightweighting Diffusion Transformers for Mobile Devices",
    subtitle: "Hardware-aware token reduction for on-device text-to-image generation",
    period: "Mar. 2026 – Present",
    role: "Team Lead · 1st author",
    partner: "Samsung Electronics, System LSI Business",
    status: "In submission",
    summary:
      "An accelerator-friendly token merging method that turns FLOPs savings into real latency savings on mobile NPUs, validated on iPhone 15 and Galaxy S24 Ultra.",
    tags: ["Efficient AI", "Diffusion Transformers", "Token Reduction", "On-device"],
    thumbnail: "/projects/mobile-dit/motivation_gpu.jpg",
    highlights: [
      { value: "1.45×", label: "Transformer speedup on device" },
      { value: "3", label: "T2I models (PixArt-α, SD3.5-M, FLUX.2-Klein-4B)" },
      { value: "2", label: "phones (iPhone 15, Galaxy S24 Ultra)" },
    ],
    sections: [
      {
        heading: "Motivation",
        paragraphs: [
          "Diffusion Transformers (DiTs) now lead text-to-image generation, but their parameter count, memory footprint and inference time make them hard to run on phones and edge devices, where compute, memory and latency budgets are tight.",
          "Token reduction is a natural way to cut that cost. Most existing methods, however, choose and reorder tokens with irregular operations such as sorting, top-k, argmax, greedy matching and gather/scatter. These run reasonably on GPUs, but mobile NPUs and Apple's Neural Engine are built for dense GEMM and convolution. On those chips the irregular operations cause low utilization, CPU fallback and extra memory traffic, so the FLOPs a method saves often do not show up as lower latency on the phone.",
        ],
        figures: [
          {
            src: "/projects/mobile-dit/motivation_gpu.jpg",
            caption:
              "On a GPU, existing token reduction methods (ToMA, SiTo) reduce FLOPs and give a modest speedup. The goal of this project is to obtain real speedups on mobile accelerators as well.",
          },
        ],
      },
      {
        heading: "Approach (overview)",
        bullets: [
          "Token merging built only from hardware-efficient operations: learned token-to-slot assignments and fixed-size matrix multiplications, with no sorting or gather/scatter at inference time.",
          "A compression schedule learned from latency measured on the actual devices, so that compression is applied where it saves the most time for the least quality loss.",
        ],
        paragraphs: [
          "Method details will be added once the paper is public.",
        ],
      },
      {
        heading: "Key results",
        bullets: [
          "Validated on PixArt-α, Stable Diffusion 3.5 Medium and FLUX.2-Klein-4B, running on iPhone 15 and Galaxy S24 Ultra.",
          "Up to 1.45× Transformer speedup on device while preserving generation quality.",
          "Components trained at 512×512 transfer to 768×768 and 1024×1024 without retraining.",
        ],
      },
    ],
  },
  {
    slug: "ds3am",
    category: "Research",
    title: "Sharpness Minimization in a Domain-Shift Subspace for Medical Image Segmentation",
    subtitle: "DS³AM: applying SAM only to the parameters that are sensitive to domain shift",
    period: "2025 – 2026",
    role: "1st author",
    status: "Manuscript",
    summary:
      "An optimization-level domain generalization method that finds domain-shift-sensitive parameters during training and applies sharpness-aware minimization only to them.",
    tags: ["Domain Generalization", "Segmentation", "SAM", "Medical Imaging"],
    thumbnail: "/projects/ds3am/qualitative.jpg",
    highlights: [
      { value: "+3.5%p", label: "DSC over SAM" },
      { value: "+5%p", label: "DSC over the IBSI baseline" },
      { value: "~5%", label: "of parameters perturbed" },
    ],
    links: [
      {
        label: "MLSys talk",
        href: "https://mlsys.yonsei.ac.kr/2026/02/04/Medical-Domain-Generalization-Using-Sharpness-Aware-Minimization/",
      },
    ],
    sections: [
      {
        heading: "Background",
        paragraphs: [
          "Medical images differ from hospital to hospital: scanner vendors, acquisition protocols and reconstruction parameters all change the data distribution. Collecting data from many institutions is rarely practical, so models trained on a few sites often fail at unseen ones. Domain generalization asks for a model trained on limited source data that still performs well on unseen target sites.",
          "Most domain generalization work in medical imaging relies on augmentation to fill in more of the training distribution.",
        ],
        figures: [
          {
            src: "/projects/ds3am/sam_landscape.jpg",
            caption: "Sharpness-Aware Minimization (SAM) seeks flat minima: loss landscape of ResNet trained with SGD vs. with SAM.",
            narrow: true,
          },
        ],
      },
      {
        heading: "Problem",
        paragraphs: [
          "Sharpness-Aware Minimization (SAM), proposed for natural images, perturbs all parameters before each gradient step so that training lands in a minimum that is both low and flat.",
          "We found that perturbing every parameter is not always better than perturbing only the subspace of parameters that is sensitive to domain shift. What matters is reducing sharpness along the directions related to domain shift, not along every direction.",
        ],
        figures: [
          {
            src: "/projects/ds3am/motivation.jpg",
            caption:
              "(a) Augmentation shifts the empirical loss landscape. (b) Sharpness along domain-irrelevant directions does not need to be minimized. (c) DS³AM generalizes better than SAM and SGD over training.",
          },
        ],
      },
      {
        heading: "Method",
        bullets: [
          "DS³AM plugs into the standard segmentation objective with no extra modules. During training it identifies the domain-sensitive parameter subset automatically and applies SAM only to that subset.",
          "Domain shift is simulated by interpolating intermediate encoder features (output of the 2nd block) with another sample in the batch (IBSI). A domain-contrastive loss between the augmented output P_aug and the original output P_orig gives a gradient-based importance score per parameter, and the top-k% parameters form the domain-sensitive subset.",
          "Because it acts on the optimizer, DS³AM combines plug-and-play with existing augmentation-based domain generalization methods.",
        ],
        figures: [
          {
            src: "/projects/ds3am/pipeline.jpg",
            caption: "(a) DS³AM pipeline. (b) Parameter update: the perturbation ε is applied only on the selected subspace.",
            narrow: true,
          },
          {
            src: "/projects/ds3am/algorithm.jpg",
            caption: "DS³AM algorithm. Red: subspace selection by importance score. Blue: sharpness-aware update.",
            narrow: true,
          },
        ],
      },
      {
        heading: "Results",
        bullets: [
          "Combined with the proposed feature augmentation (IBSI), DS³AM improves DSC by up to +3.5%p over SAM and up to +5%p over the IBSI baseline.",
          "With MixUp and TriD as baselines, plain SAM sometimes lowers performance, while DS³AM improves it consistently.",
          "The trade-off between DSC and HD95 seen with SAM shrinks, giving balanced gains on both metrics.",
          "A top-k subspace of about 5% of all parameters is enough, which keeps optimization efficient.",
        ],
        figures: [
          {
            src: "/projects/ds3am/table.jpg",
            caption: "Segmentation performance on the Fundus (3 domains) and M&Ms (2 domains) datasets with three base augmentations.",
          },
          {
            src: "/projects/ds3am/qualitative.jpg",
            caption: "Qualitative comparison on fundus (optic disc/cup) and cardiac MRI segmentation.",
          },
          {
            src: "/projects/ds3am/topk.jpg",
            caption: "Effect of the top-k parameter ratio on the Fundus dataset.",
            narrow: true,
          },
        ],
      },
    ],
  },
  {
    slug: "m2m-reg",
    publicationOnly: true,
    category: "Research",
    title: "Mono-Modalizing Extremely Heterogeneous Multi-Modal Medical Image Registration",
    subtitle: "M2M-Reg · MICCAI 2025",
    period: "2025",
    role: "2nd author",
    status: "MICCAI 2025",
    summary:
      "Trains multi-modal deformable registration (e.g. PET–MRI) using only mono-modal similarity losses through a cyclic training scheme.",
    tags: ["Registration", "Multi-modal", "PET", "MRI"],
    thumbnail: "/projects/m2m-reg/motivation.jpg",
    highlights: [
      { value: "2×", label: "DSC (0.462 → 0.676)" },
      { value: "0.000", label: "folding ratio (from 0.676)" },
      { value: "+1.5%p", label: "DSC with only 3 aligned pairs" },
    ],
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2506.15596" },
      { label: "Code", href: "https://github.com/MICV-yonsei/M2M-Reg" },
    ],
    sections: [
      {
        heading: "Background",
        paragraphs: [
          "Clinicians routinely combine PET, MRI and CT for diagnosis. Because each scan is acquired separately, the anatomy differs in angle, scale and position, so accurate diagnosis and quantification need unsupervised deformable registration of the 3D volumes across modalities.",
        ],
      },
      {
        heading: "Problem",
        paragraphs: [
          "Existing multi-modal registration methods train with cross-modal similarity losses such as local normalized cross-correlation (LNCC) or mutual information (MI). We observed that as training lowers the LNCC objective, the actual registration quality, measured by the Dice score between segmentation masks, goes down. Cross-modal similarity metrics are a poor training signal when the modalities are extremely different.",
        ],
        figures: [
          {
            src: "/projects/m2m-reg/motivation.jpg",
            caption:
              "(a) The multi-modal similarity improves during training while registration quality (DSC) degrades for the baseline. (b) PET-to-MRI registration results.",
          },
        ],
      },
      {
        heading: "Method",
        bullets: [
          "Instead of a cross-modal loss, a cyclic topology lets multi-modal registration be learned from a sum of mono-modal losses between images of the same modality.",
          "A GradCyCon regularizer encourages diffeomorphic deformations.",
          "If the training set contains a few already-aligned pairs, they serve as bridge pairs for semi-supervised learning.",
        ],
        figures: [
          { src: "/projects/m2m-reg/framework.jpg", caption: "Framework overview: conventional vs. M2M-Reg, unsupervised and semi-supervised settings.", narrow: true },
          { src: "/projects/m2m-reg/losses.jpg", caption: "Mono-modal cycle similarity loss and the GradCyCon regularizer.", narrow: true },
        ],
      },
      {
        heading: "Results",
        bullets: [
          "Up to 2× higher DSC than prior deep-learning registration models (0.462 → 0.676).",
          "Much better deformation quality: the fraction of folding voxels (%|J_φ| ≤ 0) drops from 0.676 to 0.000.",
          "With only 3 pre-aligned pairs, DSC improves by a further 1.5%p.",
        ],
        figures: [
          { src: "/projects/m2m-reg/qualitative.jpg", caption: "PET→MRI and FA→MRI registration: existing methods with and without M2M-Reg." },
        ],
      },
    ],
  },
  {
    slug: "qwerty",
    publicationOnly: true,
    category: "Research",
    title: "QWERTY: Training-Free Motion Control via Query-Warped Video Diffusion Transformers",
    subtitle: "ECCV 2026",
    period: "2026",
    role: "3rd author",
    status: "ECCV 2026",
    summary:
      "Training-free object and camera motion control for video DiTs by warping attention queries in a semantic subspace.",
    tags: ["Video Generation", "Diffusion Transformers", "Motion Control"],
    thumbnail: "/projects/qwerty/teaser.jpg",
    highlights: [
      { value: "SOTA", label: "among training-free DiT methods" },
      { value: "−35%", label: "FTD on camera motion control" },
    ],
    links: [{ label: "Paper", href: "https://arxiv.org/abs/2607.01869" }],
    sections: [
      {
        heading: "Background",
        paragraphs: [
          "Video generation models built on Diffusion Transformers produce high-quality, expressive videos, but making objects or the camera follow a user-specified motion has received little study. Text prompting needs many samples and cannot express precise motion. Training-based control needs large extra resources and can hurt the pretrained model's quality.",
        ],
      },
      {
        heading: "Problem",
        paragraphs: [
          "Motion control methods designed for U-Net video models, such as noise warping and attention control, break down when applied directly to DiTs: videos get corrupted or barely move. DiTs use 3D full attention, which behaves differently from U-Net attention, so they need their own motion control mechanism.",
        ],
        figures: [{ src: "/projects/qwerty/teaser.jpg", caption: "Object motion control and camera motion control with QWERTY." }],
      },
      {
        heading: "Method",
        bullets: [
          "Queries inside the DiT attention are warped so that attention concentrates on the target locations, inducing temporal correspondence that matches the user-defined motion.",
          "A PCA-based channel-wise saliency score splits query features into a temporal and a semantic subspace. Warping is applied only in the frame-consistent semantic subspace, which minimizes attention distortion and artifacts.",
          "The query-warped noise prediction is used as a self-guidance signal for latent optimization, further improving controllability.",
        ],
        figures: [{ src: "/projects/qwerty/method.jpg", caption: "Overview, semantic subspace query warping, and semantic–temporal channel decomposition." }],
      },
      {
        heading: "Results",
        bullets: [
          "State of the art among training-free DiT-based methods.",
          "Better video quality and motion control than vanilla Wan (FID 46.17 → 45.95, FVD 0.677 → 0.667, FTD 0.534 → 0.512).",
          "On camera motion control, FTD improves by up to 35%, outperforming even training-based methods.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- Industry
  {
    slug: "prostate-ai",
    category: "Industry",
    title: "Prostate Lesion Diagnosis AI Solution",
    subtitle: "End-to-end AI pipeline for prostate cancer / BPH diagnosis from PSMA PET/CT and multi-parametric MRI",
    period: "Mar. 2025 – Aug. 2025",
    role: "Team Lead",
    partner: "NewCureM Inc.",
    summary:
      "Led a multimodal diagnostic product combining PSMA-1007 PET/CT with T2, ADC and DWI MRI: registration, lesion detection, zonal segmentation, classification and automated reporting.",
    tags: ["PET/CT", "MRI", "Registration", "Detection", "Segmentation", "SaMD"],
    thumbnail: "/projects/prostate-ai/zonal_seg.jpg",
    highlights: [
      { value: "91%", label: "registration accuracy (clinical evaluation)" },
      { value: "0.95", label: "lesion detection accuracy" },
      { value: "0.90", label: "mean DSC, zonal segmentation" },
    ],
    sections: [
      {
        heading: "Goal",
        paragraphs: [
          "Reading a prostate study means combining one PET scan with three MRI sequences (T2, ADC, DWI) and clinical context such as PSA, hormone therapy history and age. The aim was to automate this workflow as an AI software medical device, from raw images to a patient-specific report.",
        ],
        bullets: [
          "Preprocessing: normalize image size, voxel spacing, intensity and world coordinates.",
          "Co-registration: align PET, CT, DWI and ADC to T2.",
          "Lesion detection: find lesions on the registered PET.",
          "Zonal segmentation: segment TZ/PZ and detailed ROIs on T2.",
          "Lesion classification: classify lesions using PET, T2, ADC, DWI, PT-scale and PI-RADS scores.",
          "Report: generate a comprehensive report from the detection and classification results.",
        ],
        figures: [{ src: "/projects/prostate-ai/mri.jpg", caption: "T2, ADC and DWI MRI of the prostate.", narrow: true }],
      },
      {
        heading: "Preprocessing & co-registration",
        paragraphs: [
          "The scans are acquired at different times and differ in anatomy size, angle and field of view, so they must be deformably registered so that one lesion has the same coordinates in every image. PET carries no anatomical information, so the deformation field is estimated between the CT (already aligned with PET) and MRI, then applied to the PET.",
          "PET, CT and MRI also differ in z-range, in-plane field of view, voxel size and position in world coordinates, so I designed a preprocessing pipeline to harmonize them before registration: resampling to (1, 1, 3) mm, z-slice cropping, center alignment to T2 MRI, and crop/pad. This method is filed as a Korean patent application.",
        ],
        figures: [
          { src: "/projects/prostate-ai/preprocessing.jpg", caption: "The four preprocessing steps before registration." },
          {
            src: "/projects/prostate-ai/registration_eval.jpg",
            caption: "Mutual information between CT and T2 MRI before (Method 1) and after (Method 2) the proposed preprocessing (0.216 → 0.436), with example cases.",
          },
        ],
        bullets: ["91% accuracy in clinical usefulness evaluation of the registration."],
      },
      {
        heading: "Lesion detection",
        paragraphs: [
          "Physicians labeled tumors on the preprocessed PET. Because a single label often covered several tumors, the labels were split into independent lesions by clustering connected voxels. A deep network then predicts each lesion's center, width and height from PSMA-1007 PET and CT.",
        ],
        bullets: ["Detection accuracy: 0.95."],
        figures: [{ src: "/projects/prostate-ai/lesion_detection.jpg", caption: "Lesion detection network: PSMA-1007 PET and CT in, tumor location mask out." }],
      },
      {
        heading: "Zonal segmentation, classification & reporting",
        bullets: [
          "Zonal segmentation: a deep model splits the prostate into TZ/PZ and produces 33 detailed ROI masks for precise reading (mean DSC 0.90).",
          "Lesion classification: a multimodal model uses age, TZ volume, lesion and ROI masks, PET and MRI (T2, DWI, ADC) to predict cancer vs. BPH.",
          "Report: an automatically generated, patient-specific report with lesion locations, PET SUVmax and TZ/PZ volumes.",
        ],
        figures: [
          { src: "/projects/prostate-ai/zonal_seg.jpg", caption: "T2 → TZ/PZ segmentation → ROI segmentation." },
          { src: "/projects/prostate-ai/report.jpg", caption: "Excerpt of a generated report." },
        ],
      },
    ],
  },
  {
    slug: "brain-pet-denoising",
    category: "Industry",
    title: "Brain PET Scan-Time & Dose Reduction",
    subtitle: "From a GAN-based denoising model to a product deployed in hospitals",
    period: "May 2023 – Jul. 2024",
    role: "Main Developer · 1st author (Clinical Nuclear Medicine 2025)",
    partner: "NewCureM Inc.",
    status: "Clinical Nuclear Medicine 2025",
    summary:
      "Denoising models that restore short or low-dose brain PET scans to diagnostic quality, validated across hospitals and deployed through a DICOM/PACS pipeline at two hospitals.",
    tags: ["PET", "Denoising", "GAN", "DICOM/PACS", "Deployment"],
    thumbnail: "/projects/brain-pet-denoising/amyloid.jpg",
    highlights: [
      { value: "90%", label: "scan-time reduction" },
      { value: "93%", label: "less quantification error (SUVR)" },
      { value: "2", label: "hospitals deployed" },
    ],
    links: [
      {
        label: "Paper",
        href: "https://journals.lww.com/nuclearmed/abstract/2025/10000/gan_based_denoising_for_scan_time_reduction_and.7.aspx",
      },
    ],
    sections: [
      {
        heading: "Background",
        paragraphs: [
          "PET images how a radioactive tracer injected into the body is distributed and consumed. This work targets dopamine-transporter PET (18F FP-CIT) for Parkinson's disease, as well as amyloid and FDG brain PET.",
          "Shorter scans or lower tracer doses raise scanner throughput and cut radiation exposure and cost, but produce noisy images that are hard to read. A standard scan also takes about 15 minutes, and elderly or Parkinson's patients often cannot stay still that long, so motion artifacts degrade the image.",
        ],
      },
      {
        heading: "Method",
        bullets: [
          "A Dual Contrastive Learning GAN (DCL-GAN) trained on paired short-scan and standard-scan images.",
          "To keep consistency across z-slices and avoid flickering, the model takes three adjacent axial slices and predicts the middle one.",
          "To keep regional SUVR values intact, the output intensity distribution is calibrated to the original image, preserving clinical quantification.",
          "Separate models per tracer (Amyloid, FDG, FP-CIT) with a pipeline that selects the model for each input.",
          "Deployment: DICOM query from the hospital PACS, inference inside the software, a new unique SeriesInstanceUID for the result, and DICOM send back to PACS.",
        ],
        figures: [
          { src: "/projects/brain-pet-denoising/dclgan.jpg", caption: "DCL-GAN architecture.", narrow: true },
          { src: "/projects/brain-pet-denoising/scan_time.jpg", caption: "FP-CIT PET at 1, 3, 5, 10 and 15 minutes: raw (top) and denoised (bottom)." },
        ],
      },
      {
        heading: "Results",
        bullets: [
          "NRMSE, PSNR and SSIM improved significantly (p < .001) for 1-, 3- and 5-minute scans.",
          "In a reader study by two nuclear medicine physicians (1–5 scale), every denoised scan of 5 minutes or longer scored 5, and over 90% of denoised 3-minute scans scored 5.",
          "Parkinson's diagnosis on denoised images always matched diagnosis on standard-time scans.",
          "On standard-time scans with motion artifacts, Dice was 0.89; on 5-minute scans after denoising it rose to 0.95.",
          "External data from hospitals not seen in training reached the same performance at the same reduction rates.",
          "Product level: up to 90% scan-time reduction, 93% lower quantification error with SUVR calibration, deployed at two major hospitals in Korea.",
        ],
        figures: [
          { src: "/projects/brain-pet-denoising/external_table.jpg", caption: "External validation across hospitals (NRMSE, PSNR, SSIM)." },
          { src: "/projects/brain-pet-denoising/amyloid.jpg", caption: "Low-count (raw), denoised and full-count (ground truth) brain PET." },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- Ongoing
  {
    slug: "retinal-audit",
    category: "Ongoing",
    title: "Auditing Drug-Related Signals in Retinal Foundation Models",
    period: "Aug. 2026 – Present",
    role: "Researcher",
    partner: "Kyung Hee University Medical Center",
    summary:
      "An audit framework testing whether antidiabetic drug signals in fundus-image representations survive controls for acquisition year and clinical differences. On 82,019 images from 7,928 patients, pooled AUROC of 0.79 fell to about 0.5 after adjustment where temporal overlap was adequate.",
    tags: ["Foundation Models", "Fundus", "Confounding", "Audit"],
  },
  {
    slug: "bmd-prediction",
    category: "Ongoing",
    title: "Bone Mineral Density (BMD) Prediction",
    period: "Sep. 2026 – Oct. 2026",
    role: "Researcher",
    partner: "Severance Hospital, Rehabilitation Medicine",
    summary:
      "Built an OCR pipeline that extracts DXA measurements from scanned reports stored as DICOM images, creating reference labels to validate scoliosis- and hip-based BMD prediction models.",
    tags: ["OCR", "DICOM", "DXA"],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
