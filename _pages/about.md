---
layout: home
permalink: /
title: "AI research engineer & NLP researcher"
author_profile: false
redirect_from:
  - /about/
  - /about.html

# ---- Everything below is the copy for the home page (rendered by _layouts/home.html) ----

kicker: "It's me — NBTailee, the hardworking kid"

# The hero name, split exactly as OpenAI's o200k_base tokenizer splits "Le Duc Tai".
tokens:
  - { text: "Le",   id: "2486" }
  - { text: " Duc", id: "99043" }
  - { text: " Tai", id: "28324" }
token_note: "My name, as o200k_base tokenizes it. My handle, NBTailee, splits into NBT&nbsp;·&nbsp;a&nbsp;·&nbsp;ilee — not how I'd cut it either."

lede: "AI research engineer building foundation models that *reason* in steps. Previously machine learning engineer at **Grab**; Computer Science valedictorian at **UIT**, Ho Chi Minh City."

portrait_note: "Fig. 1 — The lanyard says Grab. In 2020, so did the delivery bag."

now:
  - when: "Now · 6 months"
    role: "AI Research Engineer"
    org: "a private research company in Germany"
    text: "Reasoning-focused foundation models for multi-step problem solving: training workflows in PyTorch with high-performance **Triton kernels**, data pipelines for large-scale training, and benchmarking to make training faster."
  - when: "6 months"
    role: "Research Intern"
    org: "National University of Singapore (NUS)"
    text: "A skill attribution framework for agent workflows. It measures whether an LLM actually follows each skill's instructions and how much each skill contributes in real time, rather than crediting skills for the final task result. This removes misleading credit assignment in multi-skill and multi-agent systems and lets an evolving agent drop skills that don't help."
  - when: "Jul 2025 — 2026"
    role: "Machine Learning Engineer"
    org: "Grab"
    text: "Vision-language OCR for merchant onboarding across Malaysia, the Philippines, Indonesia and Vietnam, at **97%+ accuracy**, served with quantization, QLoRA and vLLM. A face-matching model (ArcFace) behind a gRPC orchestrator. A multi-agent system that turns free-form requests into automation workflows, with a ReAct node selector, RAG-generated schemas, LLM-as-a-judge and a human in the loop."
  - when: "Member"
    role: "Machine Learning team"
    org: "UIT AI Club"
  - when: "2023 — 2026"
    role: "B.S. Computer Science"
    org: "UIT, Vietnam National University HCMC"
    text: "Graduated in **2.5 years** with the **Computer Science Valedictorian Award**. Four workshop papers in NLP and LLMs as a research assistant with Dr. Dang Van Thin, and a University Research Award."

interests:
  - "Self-evolving agents & web agents"
  - "Reinforcement learning for LLMs"
  - "Structural reasoning with LLMs"
  - "Prompt engineering techniques"
  - "Text classification & embedding models"
  - "Generation-based natural language inference"
  - "Retrieval-augmented generation"
research_note: "Four shared-task papers at workshops of ACL, COLING, SemEval and IberLEF — every system placed in the top ten."

diff_note: "Same company. Other side of the app."
journey:
  - { when: "2020",      what: "Food delivery rider, Grab", aside: "a part-time job in grade 10" }
  - { when: "2021 — 24", what: "Catering crew", aside: "tables, napkin folding, pouring the beer" }
  - { when: "2023",      what: "Wedding banner decorator", aside: "for the neighbours" }
  - { when: "2023",      what: "Loader, for my dad", aside: "lasted two weeks; the 50–70 kg bags of beans won" }
  - { when: "2023",      what: "Research Assistant, UIT", aside: "four papers", pivot: true }
  - { when: "2025",      what: "Machine Learning Engineer, Grab", pivot: true }
  - { when: "2026",      what: "Graduated, Computer Science valedictorian", aside: "in two and a half years", pivot: true }
  - { when: "2026",      what: "AI Research Engineer, Germany", pivot: true }
  - { when: "2026",      what: "Research Intern, NUS", pivot: true }

# Photo strip under the Path timeline (same files as the CV page)
photos:
  - { src: "shipper.jpg",  caption: "I was a <b>Shipper</b>", alt: "Tai in a delivery helmet and face mask, giving a thumbs-up" }
  - { src: "chef.jpg",     caption: "I can be a <b>Chef</b>", alt: "Tai in a grey apron holding a wooden cutting board in a supermarket aisle" }
  - { src: "mechanic.jpg", caption: "I can be a <b>Mechanic</b>", alt: "Tai in a hardware store aisle wearing ear defenders, holding a power drill and a toolbox" }
  - { src: "survivor.jpg", caption: "I can be an <b>Apocalypse Survivor</b>", alt: "Tai and a friend in a hardware store aisle, armed with a sledgehammer and a crowbar" }
  - { src: "nerd.jpg",     caption: "I was a <b>NERD</b>", alt: "Tai in a propeller cap, pointing up, beside a laptop showing a stock photo of a nerd in the same pose" }

toolkit:
  - group: "Machine learning"
    items: ["PyTorch", "Triton", "TensorFlow", "scikit-learn", "Pandas", "NumPy", "Matplotlib"]
  - group: "LLMs & NLP"
    items: ["Hugging Face", "LlamaIndex", "LangChain", "LangGraph", "NLTK", "Cohere", "vLLM", "QLoRA"]
  - group: "RAG & agents"
    items: ["Hybrid search RAG", "Knowledge-graph RAG", "Multi-agent systems", "LLM-as-a-judge", "Prompt engineering"]
  - group: "Computer vision"
    items: ["Vision-language models", "ArcFace", "YOLO (Ultralytics)", "EasyOCR", "Roboflow"]
  - group: "Backend & infra"
    items: ["Flask", "Node.js", "gRPC", "REST APIs", "Airflow", "Docker", "Postman"]
  - group: "Databases"
    items: ["Qdrant", "Neo4j", "MongoDB", "PGVector", "Pinecone", "ChromaDB", "MySQL"]

projects:
  - name: "Evo-AutoModeling Harness"
    tag: "Self-evolving auto-research"
    text: "A multi-agent LLM harness that researches, trains and tunes models for Kaggle and Codabench on its own. Four agents (main, researcher, solution scout, experiment scientist) run a loop that ranks hypotheses, tests them on CPU, proxy and GPU tiers, and learns from failed tool calls. Code runs in locked-down Docker sandboxes; runs are tracked in W&B."
    stack: ["OpenAI SDK", "Kaggle API", "W&B", "Docker", "Tavily · Exa · Serper"]
  - name: "JobTinder"
    tag: "AI platform for job seekers"
    text: "Explainable resume-to-job fit scores, a multi-agent debate with RAG that finds skill gaps and builds upskilling roadmaps, and hybrid sparse-plus-dense job retrieval with reciprocal rank fusion and a Cohere reranker. A chatbot routes each question to job search, course recommendations or knowledge retrieval."
    stack: ["Multi-agent debate", "RAG", "Hybrid retrieval", "Cohere Rerank", "HyDE"]
  - name: "UIT Agent"
    tag: "Multi-flow university Q&A"
    text: "A question-answering agent for UIT. It detects small talk, rewrites hard questions with HyDE, combines BM25 with semantic search, filters by metadata for historical questions, and reranks the results."
    stack: ["Pinecone", "LlamaIndex", "Gemini", "Cohere", "Flask", "React"]
---
