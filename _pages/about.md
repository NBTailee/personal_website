---
layout: home
permalink: /
title: "AI research engineer & NLP researcher"
author_profile: false
redirect_from:
  - /about/
  - /about.html

# ---- Copy for the home page (rendered by _layouts/home.html) ----

handle: "NBTailee"
subtitle: "AI Research Engineer · Research Intern at NUS"

bio: |
  Hi, I'm **Le Duc Tai**. I'm an AI Research Engineer at a private research company in Germany, building reasoning-focused foundation models, and a Research Intern at the [National University of Singapore](https://nus.edu.sg), where I work on skill attribution for LLM agents. Before that I was a Machine Learning Engineer at **Grab**, shipping vision-language OCR and multi-agent workflow systems.

  I graduated in Computer Science from the [University of Information Technology](https://www.uit.edu.vn) (VNU-HCM) in 2.5 years, as valedictorian. My research is on NLP and LLMs: self-evolving and web agents, structural reasoning, and retrieval-augmented generation.


callout: "🛵 **Fun fact: in 2023 I delivered food for Grab. In 2025 I built its ML systems.**"

# Newest first. Use the month when you know it.
news:
  - date: "2026"
    text: "Started as a **Research Intern at NUS**, building a framework that measures how much each skill actually contributes in multi-skill agent workflows."
  - date: "2026"
    text: "Joined a private research company in Germany as an **AI Research Engineer**, working on reasoning-focused foundation models with PyTorch and Triton kernels."
  - date: "Jun 2026"
    text: "Graduated from UIT in 2.5 years with the **Computer Science Valedictorian Award**."
  - date: "Jul 2025"
    text: "Joined **Grab** as a Machine Learning Engineer: vision-language OCR for merchant onboarding in four countries at 97%+ accuracy."
  - date: "2025"
    text: "Two papers at ACL 2025 workshops: XLLM (**7th place**, structural reasoning) and SemEval-2025 Task 9 (**8th place**, food hazard detection)."
  - date: "Jan 2025"
    text: "Our CoMeDi shared-task system took **3rd place** in Track 1 at COLING 2025."
  - date: "Sep 2024"
    text: "First paper, on classifying racial stereotypes in Spanish, at IberLEF 2024 (**9th place**, DETESTS-Dis)."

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
    url: "https://gitfront.io/r/nbtailee/4tY8e48K1tXv/agent-harness/"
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

photos_title: "Before the research"
photos:
  - { src: "shipper.jpg",  caption: "I was a Shipper", alt: "Tai in a delivery helmet and face mask, giving a thumbs-up" }
  - { src: "chef.jpg",     caption: "I can be a Chef", alt: "Tai in a grey apron holding a wooden cutting board in a supermarket aisle" }
  - { src: "mechanic.jpg", caption: "I can be a Mechanic", alt: "Tai in a hardware store aisle wearing ear defenders, holding a power drill and a toolbox" }
  - { src: "survivor.jpg", caption: "I can be an Apocalypse Survivor", alt: "Tai and a friend in a hardware store aisle, armed with a sledgehammer and a crowbar" }
  - { src: "christian.jpg", caption: "I can be a Christian", alt: "Tai in a red robe with a white sash, holding a microphone and a tall staff, on stage at a church youth event beside a boy in costume" }
  - { src: "referee.jpg",   caption: "I can be a Referee", alt: "Tai in a green shirt, smiling and holding up a red card on an outdoor court at night" }
  - { src: "lion-dancer.jpg", caption: "I can be a Lion Dancer", alt: "A lion dance troupe in red costumes with a red lion head, posing with a woman in a home decorated with religious statues" }
  - { src: "nerd.jpg",     caption: "I was a NERD", alt: "Tai in a propeller cap, pointing up, beside a laptop showing a stock photo of a nerd in the same pose" }
---
