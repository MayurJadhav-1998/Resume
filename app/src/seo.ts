import { EMAIL, GITHUB, LINKEDIN, PHONE, SITE_URL } from './site';

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'Who is Mayur Jadhav?',
    a: 'Mayur Jadhav is a Gen AI engineer based in Dallas, Texas. He builds agentic platforms, RAG systems and knowledge graphs for enterprises. He works at AT&T, previously worked at Infosys, and holds a master’s degree in Information Systems from the University of Texas at Arlington.',
  },
  {
    q: 'What does Mayur build with LLMs and RAG?',
    a: 'At AT&T he builds secure, MCP-connected agents on LangGraph, Deep Agents that learn from how people query, and a Playwright browser agent. At Infosys he built a hybrid RAG platform across GCP and Azure using BigQuery and Azure AI Search, with HyDE, MMR and LLM re-ranking.',
  },
  {
    q: 'What results has Mayur delivered?',
    a: 'Query latency down 23% on a hybrid RAG platform, analytics productivity up 42% and query accuracy up 28% with Deep Agents, manual data collection down 40% with a browser agent, and 100% compliance with enterprise security standards across more than 15 tools.',
  },
  {
    q: 'Which tools and clouds does Mayur work with?',
    a: 'LangGraph, LangChain, Model Context Protocol, Deep Agents, Playwright, hybrid RAG, Neo4j, Pinecone, ChromaDB and Azure AI Search. He deploys on GCP, Azure and AWS using Python, FastAPI, Docker, Kubernetes and Terraform.',
  },
  {
    q: 'How can I contact Mayur?',
    a: `Call ${PHONE}, email ${EMAIL}, or message him on LinkedIn at linkedin.com/in/mayurjv. He is open to new Gen AI, agent and data-platform roles.`,
  },
];

export function jsonLd(builtDate: string): string {
  const person = `${SITE_URL}#person`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': person,
        name: 'Mayur Jadhav',
        jobTitle: 'Gen AI Engineer',
        description: 'Gen AI engineer building agentic platforms, RAG systems and knowledge graphs for enterprises.',
        url: SITE_URL,
        image: `${SITE_URL}og-image.png`,
        sameAs: [LINKEDIN, GITHUB],
        address: { '@type': 'PostalAddress', addressLocality: 'Dallas', addressRegion: 'TX', addressCountry: 'US' },
        worksFor: { '@type': 'Organization', name: 'AT&T' },
        alumniOf: [
          { '@type': 'CollegeOrUniversity', name: 'The University of Texas at Arlington' },
          { '@type': 'CollegeOrUniversity', name: 'University of Pune' },
        ],
        knowsAbout: ['Generative AI', 'Large language models', 'Retrieval-augmented generation', 'AI agents', 'LangGraph', 'Model Context Protocol', 'Knowledge graphs', 'Hybrid search', 'GCP', 'Azure', 'AWS'],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}#profile`,
        url: SITE_URL,
        name: 'Mayur Jadhav · Gen AI Engineer',
        dateModified: builtDate,
        mainEntity: { '@id': person },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
  return JSON.stringify(graph).replace(/</g, '\\u003c');
}
