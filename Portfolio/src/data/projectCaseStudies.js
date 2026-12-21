import { projects } from './projects';

export const slugifyProject = (value = '') => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const byTitle = Object.fromEntries(projects.map((project) => [project.title, project]));

const CASE_STUDIES = {
  'Port Scanner': {
    subtitle: 'TCP reconnaissance and service enumeration.',
    overview:
      'Port Scanner is a cybersecurity project built to scan target systems for open TCP ports and exposed services. The repository-backed implementation focuses on practical reconnaissance tasks: identifying reachable services and collecting banner information that can support enumeration.',
    problem:
      'During reconnaissance, security testing needs a clear view of which TCP ports are open and which services are reachable on a target system.',
    objectives: [
      'Identify open ports and services on target systems.',
      'Use multi-threaded scanning to cover ports efficiently.',
      'Collect service banners to support enumeration.',
    ],
    implementation: [
      'Developed a TCP port scanner in Python.',
      'Implemented multi-threaded scanning for port checks.',
      'Implemented banner grabbing for service enumeration.',
      'Published a frontend repository and a live demo deployment.',
    ],
    evidence: [],
    findings: [],
    recommendations: [],
    lessons: [],
    notes: [],
  },
  'Payment Fraud Detection': {
    subtitle: 'Machine-learning signals for suspicious transactions.',
    overview:
      'Payment Fraud Detection is an AI/ML project that applies machine learning to payment transaction data. The recorded scope covers the model workflow from data preparation through evaluation, with the goal of detecting potentially fraudulent transactions.',
    problem:
      'Payment transactions need a way to flag potentially fraudulent activity from transaction data.',
    objectives: [
      'Detect potentially fraudulent payment transactions.',
      'Prepare transaction data for model training and evaluation.',
      'Evaluate a machine-learning model using scikit-learn.',
    ],
    implementation: [
      'Built a machine learning model in Python for fraud detection.',
      'Performed data preprocessing and feature engineering.',
      'Performed model evaluation using scikit-learn.',
      'Published a repository and a live demo deployment.',
    ],
    evidence: [],
    findings: [],
    recommendations: [],
    lessons: [],
    notes: [],
  },
  'RAG Assistant AI': {
    subtitle: 'Document-grounded answers through retrieval and generation.',
    overview:
      'RAG Assistant AI is an AI/ML assistant that answers user queries from documents. The project combines document retrieval with large language model responses so answers can be grounded in source material through embeddings.',
    problem:
      'Users need answers to questions that are grounded in document content rather than generated without document context.',
    objectives: [
      'Answer user queries from documents.',
      'Use embeddings to retrieve relevant document context.',
      'Generate responses with an LLM using retrieved context.',
    ],
    implementation: [
      'Built a Retrieval-Augmented Generation assistant in Python.',
      'Used embeddings to support document retrieval.',
      'Connected retrieved context to LLM-based response generation.',
      'Published a repository and a live Streamlit demo.',
    ],
    evidence: [],
    findings: [],
    recommendations: [],
    lessons: [],
    notes: [],
  },
  'Encrypting App': {
    subtitle: 'CipherForge cryptography toolkit for secure data operations.',
    overview:
      'Encrypting App is the CipherForge full-stack cryptography toolkit. The source record describes it as a toolkit for encoding, authenticated encryption, and hashing, with a React frontend and FastAPI/Python backend.',
    problem:
      'Common cryptography operations need an accessible toolkit for encoding, authenticated encryption, and hashing.',
    objectives: [
      'Provide encoding, authenticated encryption, and hashing workflows.',
      'Support AES-256-GCM, ChaCha20-Poly1305, RSA-OAEP, and bcrypt.',
      'Deliver the toolkit as a full-stack web application.',
    ],
    implementation: [
      'Built CipherForge as a full-stack cryptography toolkit.',
      'Implemented authenticated encryption options including AES-256-GCM and ChaCha20-Poly1305.',
      'Included RSA-OAEP and bcrypt support for encryption/hashing workflows.',
      'Used React and FastAPI/Python for the application stack.',
      'Published frontend deployment and backend repository links.',
    ],
    evidence: [],
    findings: [],
    recommendations: [],
    lessons: [],
    notes: ['The project title in source data is "Encrypting App"; the source description identifies the toolkit as CipherForge.'],
  },
  'Image Encryption': {
    subtitle: 'AES-based image confidentiality workflow.',
    overview:
      'Image Encryption is a cybersecurity project focused on protecting image data. The recorded implementation uses AES to encrypt and decrypt images so image content remains confidential.',
    problem:
      'Image data needs confidentiality protection when stored or transferred.',
    objectives: [
      'Encrypt images to protect confidentiality.',
      'Decrypt images through an AES-based workflow.',
    ],
    implementation: [
      'Implemented image encryption and decryption in Python.',
      'Used AES for data confidentiality.',
    ],
    evidence: [],
    findings: [],
    recommendations: [],
    lessons: [],
    notes: ['No repository or demo link is recorded in the source project data.'],
  },
  'UniShield AI': {
    subtitle: 'Passive AI monitoring for unidirectional network traffic.',
    overview:
      'UniShield AI is a cybersecurity detection project for router-level unidirectional IP traffic. The recorded system monitors traffic passively and raises real-time, evidence-backed alerts for selected network threats without requiring a return path or payload decryption.',
    problem:
      'Unidirectional network traffic needs monitoring that can surface suspicious behavior without relying on a return path or payload decryption.',
    objectives: [
      'Monitor router-level unidirectional IP traffic passively.',
      'Raise real-time, evidence-backed alerts.',
      'Detect DDoS, C2 beaconing, DNS tunneling, port scans, and data exfiltration patterns.',
    ],
    implementation: [
      'Built a passive AI-powered detection system in Python with FastAPI.',
      'Designed the monitoring flow around router-level unidirectional IP traffic.',
      'Used NetFlow and machine-learning based detection in the recorded stack.',
      'Focused alerting on DDoS, C2 beaconing, DNS tunneling, port scans, and data exfiltration.',
      'Published the project repository on GitHub.',
    ],
    evidence: [],
    findings: [],
    recommendations: [],
    lessons: [],
    notes: ['No demo link is recorded in the source project data.'],
  },
  'Operation DarkLeaf': {
    subtitle: 'Simulated SOC and digital forensic investigation.',
    overview:
      'Operation DarkLeaf is a graded five-phase SOC challenge based on a simulated breach at BrightLeaf Organics. The investigation used a packet capture, an authentication log, and a disk image to reconstruct the simulated incident and document response outputs.',
    problem:
      'A simulated breach scenario required investigation across network, authentication, and disk evidence to reconstruct attacker activity and produce SOC response artifacts.',
    objectives: [
      'Investigate the simulated breach using the provided packet capture, authentication log, and disk image.',
      'Reconstruct the documented attack activity across the available evidence sources.',
      'Map findings to MITRE ATT&CK and produce response artifacts.',
    ],
    implementation: [
      'Analyzed the provided packet capture as network evidence.',
      'Analyzed the provided authentication log as identity/access evidence.',
      'Analyzed the provided disk image as host/disk forensic evidence.',
      'Reconstructed the documented sequence: reconnaissance, plaintext credential exposure, SSH password spraying, service-account compromise, root escalation, cron persistence, and C2 beaconing.',
      'Mapped findings to MITRE ATT&CK and produced a prioritized risk register, detection rule, and incident response playbook.',
    ],
    evidence: [
      { label: 'Packet capture (PCAP)', detail: 'Network evidence source used in the challenge.', kind: 'source' },
      { label: 'Authentication log', detail: 'Authentication evidence source used in the challenge.', kind: 'source' },
      { label: 'Disk image', detail: 'Disk forensic evidence source used in the challenge.', kind: 'source' },
      { label: 'Operation DarkLeaf report (PDF)', detail: 'Documented investigation report.', href: byTitle['Operation DarkLeaf']?.report || null, kind: 'report' },
      { label: 'Challenge brief (PDF)', detail: 'Original challenge brief.', href: byTitle['Operation DarkLeaf']?.brief || null, kind: 'brief' },
    ],
    findings: [
      'Reconstructed reconnaissance activity from the available evidence.',
      'Documented plaintext credential exposure.',
      'Documented SSH password spraying and service-account compromise.',
      'Documented root escalation, cron persistence, and C2 beaconing.',
      'Mapped documented findings to MITRE ATT&CK.',
      'Produced a prioritized risk register, detection rule, and incident response playbook.',
    ],
    recommendations: [],
    lessons: [],
    notes: [
      'Simulated investigation / challenge scenario — not a commercial incident.',
      'Evidence is presented by source type: network evidence (PCAP), authentication log evidence, and disk forensic evidence (disk image).',
    ],
    simulated: true,
    evidenceGroups: [
      {
        title: 'Network evidence',
        items: ['Packet capture (PCAP) used to reconstruct network-visible activity.'],
      },
      {
        title: 'Authentication logs',
        items: ['Authentication log used to reconstruct access-related activity.'],
      },
      {
        title: 'Disk forensics',
        items: ['Disk image used to reconstruct host-side artifacts.'],
      },
    ],
  },
};

export function getProjectCaseStudy(project) {
  const slug = slugifyProject(project?.title || '');
  const extra = CASE_STUDIES[project?.title] || {};
  return {
    slug,
    subtitle: extra.subtitle || project?.category || 'Project case study',
    overview: extra.overview || project?.description || '',
    problem: extra.problem || '',
    objectives: extra.objectives || [],
    implementation: extra.implementation || [],
    evidence: extra.evidence || [],
    findings: extra.findings || [],
    recommendations: extra.recommendations || [],
    lessons: extra.lessons || [],
    notes: extra.notes || [],
    evidenceGroups: extra.evidenceGroups || [],
    simulated: Boolean(extra.simulated),
  };
}

export function getProjectBySlug(slug) {
  return projects.find((project) => slugifyProject(project.title) === slug) || null;
}

export function getRelatedProjects(project, limit = 3) {
  if (!project) return [];
  const sameCategory = projects.filter((item) => item.id !== project.id && item.category === project.category);
  const others = projects.filter((item) => item.id !== project.id && item.category !== project.category);
  return [...sameCategory, ...others].slice(0, limit);
}
