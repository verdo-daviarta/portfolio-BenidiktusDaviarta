import type { Project } from "./projects";

export type ArtifactType =
  "image" | "video" | "document" | "spreadsheet" | "web" | "repository";
export type DocumentExcerpt = {
  heading: string;
  sections: { heading: string; items: string[] }[];
};
export type SpreadsheetExcerpt = {
  heading: string;
  sheetName: string;
  columns: string[];
  rows: string[][];
};
export type RepositoryExcerpt = {
  owner: string;
  name: string;
  heading: string;
  branch: string;
  language: string;
  frameworks: string[];
  files: string[];
  snippet: { path: string; startLine: number; lines: string[] };
};
export type GalleryItem = {
  id: string;
  type: ArtifactType;
  title: string;
  description: string;
  year: string | null;
  technologies: string[];
  projectSlug: string | null;
  thumbnail: string | null;
  thumbnailAlt: string;
  source: string | null;
  videoProvider: "file" | "youtube" | "vimeo";
  videoId: string | null;
  captionsSource: string | null;
  projectUrl: string | null;
  repositoryUrl: string | null;
  documentUrl: string | null;
  documentPreview?: DocumentExcerpt;
  spreadsheetPreview?: SpreadsheetExcerpt;
  repositoryPreview?: RepositoryExcerpt;
  webPreview?: {
    variant?: "invitation" | "business";
    brand?: string;
    kicker?: string;
    repositoryNotice?: string;
    heading: string;
    summary: string;
    coverages: string[];
    features: string[];
  };
  isPlaceholder: boolean;
};

// These are publishing slots, not claims about completed artifacts.
// Add only reviewed, shareable work. Set isPlaceholder to false when populated.
const emptyArtifact = {
  year: null,
  technologies: [],
  projectSlug: null,
  thumbnail: null,
  thumbnailAlt: "",
  source: null,
  videoProvider: "file" as const,
  videoId: null,
  captionsSource: null,
  projectUrl: null,
  repositoryUrl: null,
  documentUrl: null,
  isPlaceholder: true,
};
export const gallery: GalleryItem[] = [
  {
    ...emptyArtifact,
    id: "command-center-launcher",
    type: "image",
    title: "Command Center · Application launcher",
    description:
      "Application launcher with access to the Command Center systems.",
    projectSlug: "command-center",
    thumbnail: "/projects/command-center/command-center-1.png",
    thumbnailAlt:
      "Command Center application launcher with monitoring, account management, cloud storage, virtual collaboration, and building management options",
    source: "/projects/command-center/command-center-1.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "command-center-monitoring",
    type: "image",
    title: "Command Center · Monitoring system",
    description:
      "Monitoring dashboard with training lists, activity summaries, and a comparison chart.",
    projectSlug: "command-center",
    thumbnail: "/projects/command-center/command-center-2.png",
    thumbnailAlt:
      "Monitoring System dashboard showing active training, yearly training lists, and a bar chart",
    source: "/projects/command-center/command-center-2.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "command-center-account-management",
    type: "image",
    title: "Command Center · Account management",
    description:
      "Account Management System dashboard with an academic calendar summary.",
    projectSlug: "command-center",
    thumbnail: "/projects/command-center/command-center-3.png",
    thumbnailAlt:
      "Account Management System dashboard showing an academic calendar bar chart and account administration menu",
    source: "/projects/command-center/command-center-3.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "command-center-virtual-collaboration",
    type: "image",
    title: "Command Center · Virtual collaboration",
    description:
      "Virtual Collaboration System dashboard with project, task, and notes charts.",
    projectSlug: "command-center",
    thumbnail: "/projects/command-center/command-center-4.png",
    thumbnailAlt:
      "Virtual Collaboration System dashboard showing project and task charts, a notes chart, and a workspace navigation menu",
    source: "/projects/command-center/command-center-4.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "command-center-cloud-storage",
    type: "image",
    title: "Command Center · Cloud storage",
    description:
      "Cloud Storage System file browser with shared folders and a document.",
    projectSlug: "command-center",
    thumbnail: "/projects/command-center/command-center-5.png",
    thumbnailAlt:
      "Cloud Storage System file browser showing folders, a PDF document, and file navigation controls",
    source: "/projects/command-center/command-center-5.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-lms-dashboard",
    type: "image",
    title: "Learning Management System · Dashboard",
    description:
      "Dashboard with learning module summaries, trainee activity, and recent reports.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail:
      "/projects/pusdiklat-bela-negara/learning-management/image-1.png",
    thumbnailAlt:
      "Learning Management System dashboard showing learning module summaries, trainee activity, and recent reports",
    source: "/projects/pusdiklat-bela-negara/learning-management/image-1.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-lms-modules",
    type: "image",
    title: "Learning Management System · Modules",
    description:
      "Learning module list with submodule links, search, and management actions.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail:
      "/projects/pusdiklat-bela-negara/learning-management/image-2.png",
    thumbnailAlt:
      "Learning Management System module list with search, pagination, and submodule links",
    source: "/projects/pusdiklat-bela-negara/learning-management/image-2.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-ar-marker-scanning",
    type: "image",
    title: "AR Learning · Marker scanning",
    description: "Camera interface for scanning a learning marker or target.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/ar-bn/ar-1.png",
    thumbnailAlt:
      "AR Learning camera interface prompting the user to aim at a marker or target",
    source: "/projects/pusdiklat-bela-negara/ar-bn/ar-1.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-ar-learning-content",
    type: "image",
    title: "AR Learning · Learning content",
    description: "Learning content catalog for the Pancasila module.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/ar-bn/ar-2.png",
    thumbnailAlt:
      "AR Learning content cards and category tabs for the Pancasila module",
    source: "/projects/pusdiklat-bela-negara/ar-bn/ar-2.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-ar-content-preview",
    type: "image",
    title: "AR Learning · Content preview",
    description: "Learning content description dialog with a playback action.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/ar-bn/ar-3.png",
    thumbnailAlt:
      "AR Learning content description dialog displayed over the learning content catalog",
    source: "/projects/pusdiklat-bela-negara/ar-bn/ar-3.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-ar-issue-document",
    type: "document",
    title: "AR_Issue",
    description:
      "Issue documentation from augmented reality checks for the PUSDIKLAT Bela Negara project.",
    projectSlug: "pusdiklat-bela-negara",
    documentUrl:
      "https://docs.google.com/document/d/1HY3UR9OErT7YvaGcMs3tYiWyV2cr2jHf-WLomZ5STB8/edit?usp=sharing",
    // Reviewed excerpt from AR_Issue; this snapshot does not sync with Google Docs.
    documentPreview: {
      heading: "MODUL & SCENARIO Unity Level Design",
      sections: [
        {
          heading: "D1 · SC001 = I-A-1",
          items: [
            "jeda scene 3a ke 4a terlalu lama",
            "clipping di baju npc siswa bagian leher dan lengan, dan tangan siswa clipping ke meja (scene 2a - 4a)",
            "envi sekolah dan bendera tidak double sided (scene 5a-8a)",
          ],
        },
        {
          heading: "SC002",
          items: [
            "jeda antar scene terlalu lama (scene 1a - 5a)",
            "setelah scene 3a ada VO yang tidak sesuai",
            "pita di kaki garuda tidak double sided (scene 2a-5a)",
          ],
        },
      ],
    },
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-vr-admin-dashboard",
    type: "image",
    title: "VR Learning · Admin dashboard",
    description:
      "Desktop VR administration dashboard with module, content, and report summaries.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/vr-bn/admin-panel-1.jpg",
    thumbnailAlt:
      "Desktop VR admin dashboard with module summaries, recent reports, and user activity",
    source: "/projects/pusdiklat-bela-negara/vr-bn/admin-panel-1.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-vr-admin-submodules",
    type: "image",
    title: "VR Learning · Admin submodules",
    description:
      "Desktop VR submodule management with search, filtering, and import controls.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/vr-bn/admin-panel-2.jpg",
    thumbnailAlt:
      "Desktop VR administration submodule list with content counts, search, and import controls",
    source: "/projects/pusdiklat-bela-negara/vr-bn/admin-panel-2.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-vr-classroom-quiz",
    type: "image",
    title: "VR Learning · Classroom quiz",
    description:
      "Virtual classroom quiz with multiple-choice answers and a timer.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/vr-bn/image3.png",
    thumbnailAlt:
      "Virtual classroom quiz displaying multiple-choice answers and a time limit",
    source: "/projects/pusdiklat-bela-negara/vr-bn/image3.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-vr-classroom-character",
    type: "image",
    title: "VR Learning · Classroom character",
    description:
      "Classroom scene with a seated character and interactive learning environment.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/vr-bn/image5.png",
    thumbnailAlt: "Uniformed virtual character seated at a desk in a classroom",
    source: "/projects/pusdiklat-bela-negara/vr-bn/image5.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-vr-training-campus",
    type: "image",
    title: "VR Learning · Training campus",
    description:
      "Outdoor training campus scene with buildings, characters, and the Indonesian flag.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/vr-bn/image6.png",
    thumbnailAlt:
      "Virtual training campus with buildings, outdoor characters, and the Indonesian flag",
    source: "/projects/pusdiklat-bela-negara/vr-bn/image6.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-vr-rendering-issue",
    type: "image",
    title: "VR Learning · Rendering issue",
    description:
      "Captured classroom rendering issue showing displaced furniture.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/vr-bn/image10.png",
    thumbnailAlt:
      "VR classroom screenshot marked ISSUED with displaced desks and chairs",
    source: "/projects/pusdiklat-bela-negara/vr-bn/image10.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-vr-classroom-scene",
    type: "image",
    title: "VR Learning · Classroom scene",
    description:
      "Virtual classroom scene with seated characters and a quiz display.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/vr-bn/image11.png",
    thumbnailAlt:
      "Virtual classroom with seated characters, desks, and a multiple-choice quiz display",
    source: "/projects/pusdiklat-bela-negara/vr-bn/image11.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-vr-character-detail",
    type: "image",
    title: "VR Learning · Character detail",
    description:
      "Close-up view of a seated character in the virtual classroom.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/vr-bn/image12.png",
    thumbnailAlt:
      "Close-up of a uniformed virtual character seated at a classroom desk",
    source: "/projects/pusdiklat-bela-negara/vr-bn/image12.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-vr-logout",
    type: "image",
    title: "VR Learning · Logout confirmation",
    description:
      "Logout confirmation dialog over the VR learning scenario catalog.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/vr-bn/image-16.png",
    thumbnailAlt:
      "Desktop VR scenario catalog with a logout confirmation dialog",
    source: "/projects/pusdiklat-bela-negara/vr-bn/image-16.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-vr-operational-guide",
    type: "image",
    title: "VR Learning · Operational guide",
    description:
      "In-app guide explaining VR learning modes and controller interactions.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/vr-bn/image-17.png",
    thumbnailAlt:
      "VR operational guide with controller diagrams and movement instructions",
    source: "/projects/pusdiklat-bela-negara/vr-bn/image-17.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-e-exam-dashboard",
    type: "image",
    title: "E-Exam · Dashboard",
    description:
      "Examination dashboard with question summaries, exam schedules, and user charts.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail: "/projects/pusdiklat-bela-negara/e-exam/exam-1.jpg",
    thumbnailAlt:
      "E-Exam dashboard showing questions, examination schedules, results, and user charts",
    source: "/projects/pusdiklat-bela-negara/e-exam/exam-1.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-data-archive-dashboard",
    type: "image",
    title: "Data Archive · Dashboard",
    description:
      "Data archive dashboard with file categories, storage summaries, and recent uploads.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail:
      "/projects/pusdiklat-bela-negara/data-archive/data-archive-1.jpg",
    thumbnailAlt:
      "Data Archive dashboard showing file categories, storage usage, and recently uploaded files",
    source: "/projects/pusdiklat-bela-negara/data-archive/data-archive-1.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-data-archive-test-cases",
    type: "spreadsheet",
    title: "Data Archive · Test cases & scenarios",
    description:
      "Test cases and scenarios for the Data Archive admin system, including login and dashboard checks.",
    projectSlug: "pusdiklat-bela-negara",
    documentUrl:
      "https://docs.google.com/spreadsheets/d/1PNT3h3j_aFL7UaqpJPOTVkDDPNO7Xi4v7qiGB7f4LeA/edit?gid=352178411#gid=352178411&range=A1:B1",
    // Approved excerpt from A1:L8 of the linked tab; no live synchronization.
    spreadsheetPreview: {
      heading: "CasesSheet",
      sheetName: "Data Archive System (BN 2025) - Admin",
      columns: ["Case Code", "Title", "Type Testing", "ExpectedResult"],
      rows: [
        [
          "TC - 001",
          "Berhasil login",
          "Positive",
          "Pastikan dapat masuk ke halaman dashboard",
        ],
        [
          "TC - 002",
          "Gagal Login - Salah Password",
          "Negative",
          "Pastikan menampilkan pesan eror",
        ],
        [
          "TC - 003",
          "Gagal Login - Salah Username",
          "Negative",
          "Pastikan menampilkan pesan eror",
        ],
        [
          "TC - 006",
          "Tampilan dashboard",
          "Positive",
          "Pasikan menampilkan summary data fille, user ,server storage dan Latest Uploaded Files",
        ],
      ],
    },
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bela-negara-data-archive-files",
    type: "image",
    title: "Data Archive · My files",
    description: "File management view with folders, search, and file actions.",
    projectSlug: "pusdiklat-bela-negara",
    thumbnail:
      "/projects/pusdiklat-bela-negara/data-archive/data-archive-2.jpg",
    thumbnailAlt:
      "Data Archive My Files view showing folders, a search field, and file management actions",
    source: "/projects/pusdiklat-bela-negara/data-archive/data-archive-2.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bahasa-admin-dashboard",
    type: "image",
    title: "Bahasa Admin · Dashboard",
    description:
      "Language learning administration dashboard with module, listening question, exam, course, and user summaries.",
    projectSlug: "pusdiklat-bahasa",
    thumbnail: "/projects/pusdiklat-bahasa/admin-panel/admin-panel-1.png",
    thumbnailAlt:
      "PUSDIKLAT Bahasa admin dashboard showing language, conversation module, listening question, exam, course, and user summaries",
    source: "/projects/pusdiklat-bahasa/admin-panel/admin-panel-1.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bahasa-admin-languages",
    type: "image",
    title: "Bahasa Admin · Language catalog",
    description: "Language catalog presented as cards with country flags.",
    projectSlug: "pusdiklat-bahasa",
    thumbnail: "/projects/pusdiklat-bahasa/admin-panel/admin-panel-2.png",
    thumbnailAlt:
      "Language administration catalog showing language cards with country flags",
    source: "/projects/pusdiklat-bahasa/admin-panel/admin-panel-2.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bahasa-admin-conversation-modules",
    type: "image",
    title: "Bahasa Admin · Conversation modules",
    description:
      "Conversation module list with language, location, area, and difficulty filters.",
    projectSlug: "pusdiklat-bahasa",
    thumbnail: "/projects/pusdiklat-bahasa/admin-panel/admin-panel-3.png",
    thumbnailAlt:
      "Conversation module administration table with search and language, location, area, and difficulty filters",
    source: "/projects/pusdiklat-bahasa/admin-panel/admin-panel-3.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bahasa-admin-listening-question",
    type: "image",
    title: "Bahasa Admin · Listening question",
    description:
      "Listening question detail with answer choices, a video preview, and question settings.",
    projectSlug: "pusdiklat-bahasa",
    thumbnail: "/projects/pusdiklat-bahasa/admin-panel/admin-panel-5.png",
    thumbnailAlt:
      "Listening question administration form showing answer choices, a classroom video preview, and question settings",
    source: "/projects/pusdiklat-bahasa/admin-panel/admin-panel-5.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bahasa-admin-exam-reports",
    type: "image",
    title: "Bahasa Admin · Exam reports",
    description: "Examination report list with language and date filters.",
    projectSlug: "pusdiklat-bahasa",
    thumbnail: "/projects/pusdiklat-bahasa/admin-panel/admin-panel-6.png",
    thumbnailAlt:
      "Examination report administration table with language and date filters",
    source: "/projects/pusdiklat-bahasa/admin-panel/admin-panel-6.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bahasa-vr-conversation-modes",
    type: "image",
    title: "Bahasa VR · Conversation modes",
    description:
      "Beginner classroom conversation scenario with Exercise and Exam options.",
    projectSlug: "pusdiklat-bahasa",
    thumbnail: "/projects/pusdiklat-bahasa/vr/image-1.png",
    thumbnailAlt:
      "VR classroom conversation selection for Fill the Free Time with Exercise and Exam buttons and two uniformed characters",
    source: "/projects/pusdiklat-bahasa/vr/image-1.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bahasa-vr-mandarin-dialogue",
    type: "image",
    title: "Bahasa VR · Mandarin dialogue",
    description:
      "Conversation interface with Mandarin text, Latin transliteration, and a Record Answer control.",
    projectSlug: "pusdiklat-bahasa",
    thumbnail: "/projects/pusdiklat-bahasa/vr/image-10.png",
    thumbnailAlt:
      "VR Mandarin conversation with Chinese text, Latin transliteration, Record Answer control, and uniformed characters",
    source: "/projects/pusdiklat-bahasa/vr/image-10.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bahasa-vr-answer-controls",
    type: "image",
    title: "Bahasa VR · Answer controls",
    description:
      "Participant dialogue and recorded answer text with Send Answer and Delete Answer controls.",
    projectSlug: "pusdiklat-bahasa",
    thumbnail: "/projects/pusdiklat-bahasa/vr/image-41.png",
    thumbnailAlt:
      "VR conversation panel showing participant and user answer text, Send Answer and Delete Answer buttons, and two characters",
    source: "/projects/pusdiklat-bahasa/vr/image-41.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bahasa-vr-recording-answer",
    type: "image",
    title: "Bahasa VR · Recording an answer",
    description:
      "Voice answer interface captured in the Recording state during a Mandarin conversation.",
    projectSlug: "pusdiklat-bahasa",
    thumbnail: "/projects/pusdiklat-bahasa/vr/image-64.png",
    thumbnailAlt:
      "VR Mandarin conversation panel with participant text, user answer text, and a red Recording indicator",
    source: "/projects/pusdiklat-bahasa/vr/image-64.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bahasa-vr-answer-report",
    type: "image",
    title: "Bahasa VR · Answer report",
    description:
      "Conversation report comparing the user answer with the expected answer and displaying assessment feedback.",
    projectSlug: "pusdiklat-bahasa",
    thumbnail: "/projects/pusdiklat-bahasa/vr/image-65.png",
    thumbnailAlt:
      "VR conversation report showing participant text, Your Answer and Right Answer fields, time log, and Incorrect feedback",
    source: "/projects/pusdiklat-bahasa/vr/image-65.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bahasa-vr-meeting-room",
    type: "image",
    title: "Bahasa VR · Meeting room scenario",
    description:
      "Intermediate Notable cities conversation in a meeting room with Exercise and Exam options.",
    projectSlug: "pusdiklat-bahasa",
    thumbnail: "/projects/pusdiklat-bahasa/vr/image-67.png",
    thumbnailAlt:
      "VR meeting room with seated characters and the Notable cities conversation selection panel",
    source: "/projects/pusdiklat-bahasa/vr/image-67.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bahasa-vr-outdoor-conversation",
    type: "image",
    title: "Bahasa VR · Outdoor conversation",
    description:
      "Advanced Earthquake Disaster language conversation scenario in an outdoor seating area.",
    projectSlug: "pusdiklat-bahasa",
    thumbnail: "/projects/pusdiklat-bahasa/vr/image-72.png",
    thumbnailAlt:
      "VR outdoor seating area with characters and an advanced Earthquake Disaster conversation selection panel",
    source: "/projects/pusdiklat-bahasa/vr/image-72.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "bahasa-vr-scenario-navigation",
    type: "image",
    title: "Bahasa VR · Scenario navigation",
    description:
      "Immersive scenario selection with difficulty labels and a green floor navigation marker.",
    projectSlug: "pusdiklat-bahasa",
    thumbnail: "/projects/pusdiklat-bahasa/vr/image-76.png",
    thumbnailAlt:
      "VR scenario navigation showing Cultural Economic Advantages and Immigration Area labels with a green floor marker",
    source: "/projects/pusdiklat-bahasa/vr/image-76.png",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "tekfunghan-student-dashboard",
    type: "image",
    title: "Tekfunghan · Student management dashboard",
    description:
      "Student management dashboard with training and student summaries and a student count chart.",
    projectSlug: "pusdiklat-tekfunghan",
    thumbnail: "/projects/pusdiklat-tekfunghan/image-2.jpg",
    thumbnailAlt:
      "PUSDIKLAT Tekfunghan student management dashboard showing training and student summaries with a student count chart",
    source: "/projects/pusdiklat-tekfunghan/image-2.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "tekfunghan-student-registration",
    type: "image",
    title: "Tekfunghan · Student registration",
    description:
      "Student information welcome page with campus imagery, student instructions, and an NRP/NIP registration field.",
    projectSlug: "pusdiklat-tekfunghan",
    thumbnail: "/projects/pusdiklat-tekfunghan/image-1.jpg",
    thumbnailAlt:
      "Tekfunghan student information welcome page showing the campus entrance, institutional logos, and an empty NRP/NIP registration field",
    source: "/projects/pusdiklat-tekfunghan/image-1.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "tekfunghan-academic-assessment",
    type: "image",
    title: "Tekfunghan · Academic assessment",
    description:
      "Academic assessment training list with training and year filters, search, status labels, and pagination.",
    projectSlug: "pusdiklat-tekfunghan",
    thumbnail: "/projects/pusdiklat-tekfunghan/image-3.jpg",
    thumbnailAlt:
      "Tekfunghan academic assessment table with training and year filters, cohort search, training status labels, and pagination",
    source: "/projects/pusdiklat-tekfunghan/image-3.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "tekfunghan-alumni-dashboard",
    type: "image",
    title: "Tekfunghan · Alumni management",
    description:
      "Alumni management dashboard showing completed training summaries and a training list.",
    projectSlug: "pusdiklat-tekfunghan",
    thumbnail: "/projects/pusdiklat-tekfunghan/image-4.jpg",
    thumbnailAlt:
      "Tekfunghan alumni management dashboard showing completed training counts and a table of training cohorts, participants, and dates",
    source: "/projects/pusdiklat-tekfunghan/image-4.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "pusdatin-confidential-cover",
    type: "image",
    title: "PUSDATIN · Confidential project",
    description:
      "Illustrated confidentiality cover, not a project screenshot. Project data and media are withheld to respect client confidentiality.",
    projectSlug: "pusdatin",
    thumbnail: "/projects/pusdatin/confidential-cover.svg",
    thumbnailAlt:
      "Illustrated PUSDATIN confidential project cover with a closed folder and a Confidential stamp; no project data is shown",
    source: "/projects/pusdatin/confidential-cover.svg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "pusdatin-confidential-library",
    type: "image",
    title: "PUSDATIN · Documentation withheld",
    description:
      "Illustrated privacy notice, not an actual project document. Screenshots, internal files, and client documentation are not published because the project is confidential.",
    projectSlug: "pusdatin",
    thumbnail: "/projects/pusdatin/confidential-library.svg",
    thumbnailAlt:
      "Illustrated PUSDATIN privacy notice on tilted paper stamped Not for public release; no actual project documentation is shown",
    source: "/projects/pusdatin/confidential-library.svg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "ems-dashboard",
    type: "image",
    title: "EMS · Dashboard",
    description:
      "Energy monitoring dashboard with energy usage, gateway and device summaries, and upcoming schedules.",
    projectSlug: "ems-energy-management-system",
    thumbnail: "/projects/ems/EMS 2.jpg",
    thumbnailAlt:
      "EMS dashboard showing energy usage, gateway and device summaries, and upcoming schedules",
    source: "/projects/ems/EMS 2.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "ems-login",
    type: "image",
    title: "EMS · Sign in",
    description:
      "Sign-in page with empty username and password fields and a verification widget.",
    projectSlug: "ems-energy-management-system",
    thumbnail: "/projects/ems/EMS 1.jpg",
    thumbnailAlt:
      "EMS sign-in page with Smart Energy branding, empty login fields, and a verification widget",
    source: "/projects/ems/EMS 1.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "ems-schedules",
    type: "image",
    title: "EMS · Schedules",
    description:
      "Schedule management with active and upcoming schedule summaries, search, and scheduled room actions.",
    projectSlug: "ems-energy-management-system",
    thumbnail: "/projects/ems/EMS 3.jpg",
    thumbnailAlt:
      "EMS schedules page showing schedule summaries, active and upcoming tabs, a search field, and a schedule table",
    source: "/projects/ems/EMS 3.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "ems-rooms",
    type: "image",
    title: "EMS · Rooms",
    description:
      "Room inventory with gateway and device summaries, energy usage, search, and status controls.",
    projectSlug: "ems-energy-management-system",
    thumbnail: "/projects/ems/EMS 4.jpg",
    thumbnailAlt:
      "EMS rooms page showing room, gateway, and device summaries and a room table with energy usage and status controls",
    source: "/projects/ems/EMS 4.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "ems-gateways",
    type: "image",
    title: "EMS · Gateways",
    description:
      "Gateway inventory with connection status, installation dates, search, and management actions.",
    projectSlug: "ems-energy-management-system",
    thumbnail: "/projects/ems/EMS 5.jpg",
    thumbnailAlt:
      "EMS gateways table showing gateway names, installation dates, online status, search, and management actions",
    source: "/projects/ems/EMS 5.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "ems-devices",
    type: "image",
    title: "EMS · Devices",
    description:
      "Electrical device inventory with on and off summaries, gateway and room assignments, and status controls.",
    projectSlug: "ems-energy-management-system",
    thumbnail: "/projects/ems/EMS 6.jpg",
    thumbnailAlt:
      "EMS devices page showing device summaries and a table of devices, gateways, rooms, reporting intervals, and status controls",
    source: "/projects/ems/EMS 6.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "ems-energy-reports",
    type: "image",
    title: "EMS · Energy reports",
    description:
      "Energy reports with usage summaries, per-device readings, date ranges, search, and an export control.",
    projectSlug: "ems-energy-management-system",
    thumbnail: "/projects/ems/EMS 7.jpg",
    thumbnailAlt:
      "EMS reports page showing energy usage summaries, device readings, date ranges, usage totals, search, and an export button",
    source: "/projects/ems/EMS 7.jpg",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "ems-test-scenarios",
    type: "spreadsheet",
    title: "EMS · Test scenarios",
    description:
      "A reviewed excerpt of EMS test scenarios covering login, notifications, schedules, and rooms. Open the spreadsheet for the full test plan.",
    projectSlug: "ems-energy-management-system",
    documentUrl:
      "https://docs.google.com/spreadsheets/d/1BDZLZis_2wGaVi9Oiv-3FqI33elyFFtfi3bME7K76qs/edit?gid=811114103#gid=811114103&range=A2",
    // Static excerpt: Test Scenarios A5:C30 and I5:J30; no test data or results.
    spreadsheetPreview: {
      heading: "Test Scenario Prioritas — Starter Set",
      sheetName: "Test Scenarios",
      columns: ["Test ID", "Scenario", "Layer", "Priority"],
      rows: [
        ["TS-001", "Login dengan credential valid", "UI+API", "P0"],
        ["TS-009", "Notifikasi CRUD oleh user lain", "Socket+UI", "P1"],
        ["TS-017", "Tambah schedule non-repeat", "API+UI", "P0"],
        ["TS-025", "Tambah room valid dan duplikat", "API+UI", "P1"],
      ],
    },
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "test-planning",
    type: "spreadsheet",
    title: "Test planning",
    description:
      "EMS test planning overview covering the application, testing target, available tools, and project objective.",
    projectSlug: "ems-energy-management-system",
    documentUrl:
      "https://docs.google.com/spreadsheets/d/1BDZLZis_2wGaVi9Oiv-3FqI33elyFFtfi3bME7K76qs/edit?gid=1712295592#gid=1712295592&range=A2",
    // Reviewed Overview fields from A6:B10; exclude environment URLs and KPI claims.
    spreadsheetPreview: {
      heading: "EMS — Test Plan",
      sheetName: "Overview",
      columns: ["Informasi", "Detail"],
      rows: [
        ["Nama aplikasi", "EMS — Energy Management System"],
        ["Target", "Chrome Desktop dan Chrome Mobile"],
        ["Tools tersedia", "Cypress, Playwright, Postman"],
        [
          "Tujuan",
          "Memantau energi dan mengelola room, gateway IoT, device, schedule, notifikasi, report, user, dan role.",
        ],
      ],
    },
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "automation-demo",
    type: "video",
    title: "Automation demo",
    description:
      "A Cypress browser automation testing recording for the Energy Management System (EMS).",
    technologies: ["Cypress"],
    thumbnail: "/videos/automation-demo-poster.webp",
    thumbnailAlt:
      "Cypress test runner showing the EMS automation test specifications",
    source:
      "/videos/EMS_Automation_Testing - Google Chrome 2026-10-27 10-10-49.mp4",
    videoProvider: "file",
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "qa-documentation",
    type: "document",
    title: "QA documentation",
    description: "A space for a reviewed testing document or API collection.",
  },
  {
    ...emptyArtifact,
    id: "work-screenshot",
    type: "image",
    title: "Work screenshot",
    description:
      "A space for a non-confidential project or testing artifact screenshot.",
  },
  {
    ...emptyArtifact,
    id: "web-project",
    type: "web",
    title: "Test Execution Report AI Assistant",
    description:
      "A QA workspace for drafting test scenarios from requirements and UI screenshots, reviewing test cases, and exporting them to CSV.",
    technologies: ["React", "TypeScript", "Express", "SQLite"],
    repositoryUrl:
      "https://github.com/verdo-daviarta/Test-Execution-Report-AI-Assistant",
    webPreview: {
      heading: "From requirements to test-ready drafts.",
      summary: "AI-assisted test design. Reviewed by QA.",
      coverages: ["Positive", "Negative", "Validation", "Boundary"],
      features: [
        "UI screenshot analysis",
        "Editable scenarios",
        "Saved history",
        "CSV export",
      ],
    },
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "automation-source",
    type: "repository",
    title: "EMS · QA automation source",
    description:
      "Cypress-led UI automation for EMS, with Playwright API, mobile, and responsive checks.",
    projectSlug: "ems-energy-management-system",
    technologies: ["Cypress", "Playwright", "JavaScript"],
    repositoryUrl: "https://github.com/verdo-daviarta/ems-automation-2026",
    // Reviewed repository structure and source excerpt; no live GitHub sync.
    repositoryPreview: {
      owner: "verdo-daviarta",
      name: "ems-automation-2026",
      heading: "EMS QA Automation",
      branch: "main",
      language: "JavaScript",
      frameworks: ["Cypress", "Playwright"],
      files: [
        "cypress/e2e/",
        "cypress/pages/",
        "playwright/tests/",
        "shared/",
        "docs/",
      ],
      snippet: {
        path: "cypress/e2e/FEAT-013-energy-summary/energy-summary.cy.js",
        startLine: 13,
        lines: [
          "dashboardPage.trackEnergySummary();",
          "cy.loginAs(role);",
          "dashboardPage.assertReady();",
          "dashboardPage.waitForEnergySummary();",
          "",
          "dashboardPage.energyUsageCard.should('be.visible');",
          "dashboardPage.energyUsageUnit.should('be.visible');",
        ],
      },
    },
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "wedding-invitation-web",
    type: "web",
    title: "Wedding Invitation",
    description:
      "A personal wedding invitation with an event timeline, photo gallery, music controls, and RSVP interface.",
    technologies: ["React", "TypeScript", "vinext", "Vite"],
    repositoryUrl: "https://github.com/verdo-daviarta/wedding-invitation",
    webPreview: {
      variant: "invitation",
      brand: "Wedding Invitation",
      kicker: "Celebrations / Web experience",
      heading: "A little story. A lifetime together.",
      summary:
        "An invitation designed around moments, memories, and celebration.",
      coverages: [],
      features: [
        "Event timeline",
        "Photo gallery",
        "Music controls",
        "RSVP interface",
      ],
    },
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "light4web-web",
    type: "web",
    title: "light4web · Custom Apparel",
    description:
      "A clothing production business website with product browsing, product details, consultation, and order interfaces.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    repositoryUrl: "https://github.com/verdo-daviarta/light4web",
    webPreview: {
      variant: "business",
      brand: "light4web",
      kicker: "Custom apparel / Business website",
      heading: "Made to wear. Built for your brand.",
      summary:
        "A digital storefront connecting custom apparel with a consultation-led ordering experience.",
      coverages: [],
      features: [
        "Product catalogue",
        "Product details",
        "Consultation interface",
        "Order interface",
      ],
      repositoryNotice: "Private repository · GitHub access required",
    },
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "cashback-sociolla-finance-source",
    type: "repository",
    title: "Cashback Sociolla Finance · QA Source",
    description:
      "Java browser automation for finance workflows, organised with page objects, Cucumber features, TestNG, and reusable browser strategies.",
    technologies: ["Java", "Selenium", "Cucumber", "TestNG", "Maven"],
    repositoryUrl: "https://github.com/verdo-daviarta/CashbackSociollaFinance",
    repositoryPreview: {
      owner: "verdo-daviarta",
      name: "CashbackSociollaFinance",
      heading: "Cashback Finance QA",
      branch: "master",
      language: "Java",
      frameworks: ["Selenium", "Cucumber", "TestNG"],
      files: [
        "src/main/java/com/juaracoding/pages/",
        "src/main/resources/",
        "src/test/java/com/juaracoding/",
        "pom.xml",
      ],
      snippet: {
        path: "src/main/java/com/juaracoding/drivers/strategies/DriverStrategy.java",
        startLine: 3,
        lines: [
          "import org.openqa.selenium.WebDriver;",
          "",
          "public interface DriverStrategy {",
          "",
          "    WebDriver setStrategy();",
          "",
          "}",
        ],
      },
    },
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "sqa-batch-training-source",
    type: "repository",
    title: "SQA Batch Training · Selenium Source",
    description:
      "Java and Selenium training exercises covering checkboxes, radio buttons, text fields, web tables, and browser window handling.",
    technologies: ["Java", "Selenium", "Maven"],
    repositoryUrl: "https://github.com/verdo-daviarta/SQABatchTrainingProject",
    repositoryPreview: {
      owner: "verdo-daviarta",
      name: "SQABatchTrainingProject",
      heading: "Selenium Training",
      branch: "master",
      language: "Java",
      frameworks: ["Selenium", "Maven"],
      files: [
        "src/main/java/com/juaracoding/CheckBox.java",
        "src/main/java/com/juaracoding/WebTables.java",
        "src/main/java/com/juaracoding/HandlingWindow.java",
        "pom.xml",
      ],
      snippet: {
        path: "src/main/java/com/juaracoding/CheckBox.java",
        startLine: 12,
        lines: [
          "import org.openqa.selenium.By;",
          "import org.openqa.selenium.JavascriptExecutor;",
          "import org.openqa.selenium.Keys;",
          "import org.openqa.selenium.WebDriver;",
          "import org.openqa.selenium.chrome.ChromeDriver;",
        ],
      },
    },
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "test-qa-mobile-source",
    type: "repository",
    title: "Appium Mobile Testing",
    description:
      "Kotlin and UI Automator tests for Eraspace on Android, covering failed sign-in, account access, and points history.",
    technologies: ["Kotlin", "UI Automator", "JUnit"],
    repositoryUrl: "https://github.com/verdo-daviarta/TestQAMobile",
    repositoryPreview: {
      owner: "verdo-daviarta",
      name: "TestQAMobile",
      heading: "Eraspace Android Tests",
      branch: "main",
      language: "Kotlin",
      frameworks: ["UI Automator", "JUnit"],
      files: ["app/src/androidTest/", "app/build.gradle.kts", "README.md"],
      snippet: {
        path: "app/src/androidTest/java/com/example/testqamobile/eraspace/HomeScreen.kt",
        startLine: 3,
        lines: [
          "import androidx.test.uiautomator.By",
          "import org.junit.Assert.assertTrue",
          "import java.util.regex.Pattern",
          "",
          "internal class HomeScreen(private val app: EraspaceApp) {",
        ],
      },
    },
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "jmeter-bookstore-performance-source",
    type: "repository",
    title: "JMeter Performance testing bookstore",
    description:
      "Apache JMeter test plan and reports for the DemoQA Book Store API, covering sign-in, catalog lookup, and collection updates.",
    technologies: ["Apache JMeter", "JMX"],
    repositoryUrl:
      "https://github.com/verdo-daviarta/jmeter-bookstore-performance",
    repositoryPreview: {
      owner: "verdo-daviarta",
      name: "jmeter-bookstore-performance",
      heading: "Book Store API Performance",
      branch: "main",
      language: "JMX",
      frameworks: ["Apache JMeter"],
      files: ["bookstore.jmx", "baseline-aggregate.csv", "report-load-10/"],
      snippet: {
        path: "bookstore.jmx",
        startLine: 1,
        lines: [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<jmeterTestPlan version="1.2" properties="5.0" jmeter="5.6.3">',
          "  <hashTree>",
          '    <TestPlan guiclass="TestPlanGui" testclass="TestPlan" testname="bookstore">',
        ],
      },
    },
    isPlaceholder: false,
  },
  {
    ...emptyArtifact,
    id: "test-qa-playwright-source",
    type: "repository",
    title: "Appium Mobile Testing : Playwright WEB Testing",
    description:
      "Playwright and TypeScript tests for Demo CURA login, required date validation, and appointment confirmation across Chromium, Firefox, and WebKit.",
    technologies: ["Playwright", "TypeScript"],
    repositoryUrl: "https://github.com/verdo-daviarta/Test-QA",
    repositoryPreview: {
      owner: "verdo-daviarta",
      name: "Test-QA",
      heading: "Demo CURA Playwright",
      branch: "main",
      language: "TypeScript",
      frameworks: ["Playwright"],
      files: [
        "Automation Script Web/src/tests/",
        "Automation Script Web/src/pages/",
        "Automation Script Web/src/fixtures/",
      ],
      snippet: {
        path: "Automation Script Web/src/pages/homepage.ts",
        startLine: 1,
        lines: [
          "import type { Page } from '@playwright/test';",
          "",
          "export class HomePage {",
          "  constructor(private readonly page: Page) {}",
          "",
          "  async openLogin() {",
          "    await this.page.goto('/');",
          "    await this.page.getByRole('link', { name: 'Make Appointment', exact: true }).click();",
          "  }",
          "}",
        ],
      },
    },
    isPlaceholder: false,
  },
];
export const artifactLabels: Record<ArtifactType, string> = {
  image: "Image",
  video: "Video",
  document: "Document",
  spreadsheet: "Spreadsheet",
  web: "Web project",
  repository: "Repository",
};

// A view record for every project's main image, even before media is supplied.
// It is not added to the published work gallery.
export function getProjectMedia(
  project: Pick<Project, "slug" | "title" | "thumbnail" | "thumbnailAlt">,
): GalleryItem {
  const screenshot = project.thumbnail
    ? gallery.find(
        (item) =>
          item.projectSlug === project.slug &&
          item.type === "image" &&
          (item.source === project.thumbnail ||
            item.thumbnail === project.thumbnail) &&
          !item.isPlaceholder,
      )
    : undefined;
  return (
    screenshot ?? {
      ...emptyArtifact,
      id: `${project.slug}-primary-media`,
      type: "image",
      title: project.title,
      description: project.thumbnail
        ? `${project.title} project screenshot.`
        : "Project media has not been provided yet.",
      projectSlug: project.slug,
      thumbnail: project.thumbnail,
      thumbnailAlt: project.thumbnailAlt,
      source: project.thumbnail,
      isPlaceholder: !project.thumbnail,
    }
  );
}
