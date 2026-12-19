---
layout: archive
title: "CV"
display_title: "Curriculum Vitae"
lede: "AI research engineer, formerly at Grab, and Computer Science valedictorian at UIT — and, before all that, a lot of other jobs."
body_class: "prose prose--cv"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

Education
======
* June 2023 to June 2026: **B.S. in Computer Science**
  * **University of Information Technology of Ho Chi Minh city (UIT)** — Vietnam National University
  * **Graduated within 2.5 years**
  * **Computer Science Valedictorian Award**

Work experience
======
* Now (6 months): **AI Research Engineer**
  * **Organization**: **Private research company in Germany**
  * Research and develop reasoning-focused foundation models to enhance multi-step reasoning and problem-solving capabilities.
  * Implement and optimize model training workflows using PyTorch and high-performance Triton kernels.
  * Build scalable data pipelines for large-scale dataset processing and model training.
  * Evaluate model performance and optimize training efficiency through experimentation and benchmarking.

* 6 months: **Research Intern**
  * **Organization**: **National University of Singapore (NUS)**
  * Developed a skill attribution framework to measure LLM instruction adherence and evaluate individual skill impact, eliminating misleading credit assignment in multi-skill agent workflows.
  * Designed a precise evaluation mechanism for agent evolution, shifting reliance away from end-task output to directly measure real-time skill contribution and eliminate non-contributing skills.
  * Resolved credit assignment errors in multi-agent/multi-skill systems by auditing actual instruction execution rather than relying on final task success metrics.

* July 2025 to 2026 (1 year): **Machine Learning Engineer**
  * **Organization**: **Grab**
  * Researched, optimized, and deployed Vision Language Models (VLLMs) for large-scale OCR tasks across Malaysia, the Philippines, Indonesia, and Vietnam for the merchant onboarding process, surpassing 97% accuracy, with pipeline optimizations using quantization, QLoRA and vLLM serving.
  * Deployed a face-matching model (ArcFace) with a Python orchestrator in gRPC.
  * Used Airflow to schedule annual data embedding injection into PostgreSQL.
  * Built a multi-agent AI system to transform free-form user input into structured automation workflows (nodes and edges).
  * Implemented a NODE-SELECTOR ReAct agent to identify required node types and a RAG-based NODE-SCHEMA agent to dynamically generate schemas using a vector database.
  * Integrated human-in-the-loop feedback and LLM-as-a-judge.

* July 2023: **Research Assistant**
  * **Organization**: **University of Information Technology of Ho Chi Minh city (UIT)**
  * Duties included: Conducting 4 workshop research papers in NLP/LLM.
  * Supervisor: Dr. Dang Van Thin  

* 2021 to 2024: **Catering service**
  * **Organization**: **Who ever hire me**
  * Duties included: Setting up the table, chair, Napkin folding, decorating the cuisines, and pouring the beer. ^_^

* 2023: **Marriage Banner Decorator**
  * **Organization**: **My neighbor**
  * Duties included: Setting up and decorating everything in a wedding. :))))))))
  
* 2023 (it only lasted for 2 weeks): **Loader**
  * **Organization**: **My DAD HIRED me**
  * Duties included: I need to carry a 50-70 kg bag of beans. I CAN'T survive with this job LOLOL.

* 2023: **Food Delivery (Shipper)**
  * **Organization**: **Grab**
  * Duties included: SHIPPING FOOD !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

Publications
======
{% assign pubs = site.publications | sort: 'date' | reverse %}
<ol class="cards" role="list">{% for post in pubs %}{% include pub-row.html post=post %}{% endfor %}</ol>

Awards
======
* **3rd place** — CoMeDi competition, Track 1, COLING 2025
* **7th place** — XLLM@ACL 2025: LLM for Structural Reasoning, ACL
* **8th place** — SemEval-2025 Task 9: The Food Hazard Detection Challenge, ACL
* **9th place** — DETESTS-Dis, IberLEF 2024, Track 1, SEPLN
* **University Research Award**
* **Computer Science Valedictorian Award**, UIT

Projects
======
* **Evo-AutoModeling Harness** — a self-evolving auto-research harness for ML model fine-tuning, training and optimization
  * Multi-agent LLM harness (OpenAI SDK) with four specialized agents — main, researcher, solution-scout, experiment-scientist — that autonomously research, develop, train and optimize models for Kaggle and Codabench competitions.
  * Recursive self-improvement: learns from failed tool calls and experimental outcomes, updating agent-specific lessons and research strategies across iterations.
  * Iterative research loop that analyzes prediction errors, ranks experiment hypotheses, tests them across CPU/proxy/GPU tiers, and keeps persistent experiment records to avoid redundant trials.
  * Kaggle API GPU training, Weights & Biases monitoring (over/underfitting detection, early stopping, best-model restoration) and Codabench integration with budget-aware submissions.
  * Docker-isolated Python/Bash tool execution with network isolation, read-only root filesystem, non-root execution and CPU/memory limits; web research via Tavily, Exa and Serper.
* **JobTinder** — smart AI platform for job seekers
  * Resume–job fit scoring with LLM-driven prompting pipelines and an explainable match score.
  * Skill-gap analysis and upskilling roadmaps from a multi-agent debating system with RAG.
  * Job recommendations from a hybrid sparse + dense retriever with reciprocal rank fusion and Cohere reranking.
  * Job & course chatbot with HyDE query transformation, small-talk detection and intelligent query routing.
* **UIT Agent** — multi-flow question-answering system
  * Small-talk detection, HyDE query transformation, hybrid BM25 + semantic search, metadata filtering and reranking.
  * Pinecone, LlamaIndex, Hugging Face, Gemini, Cohere, Flask, ReactJS.

Who Am I when I was in high school ???????????
======
- I can be a **Chef**
![Tai in a grey apron holding a wooden cutting board in a supermarket aisle]({{ base_path }}/images/web/chef.jpg)
- I can be a **Mechanic**
![Tai in a hardware store aisle wearing ear defenders, holding a power drill and a toolbox]({{ base_path }}/images/web/mechanic.jpg)
- I can be an **Apocalypse Survivor**
![Tai and a friend in a hardware store aisle, armed with a sledgehammer and a crowbar]({{ base_path }}/images/web/survivor.jpg)
- I was a **Shipper** (this is my part-time job when I was in grade 10)
![Tai in a delivery helmet and face mask, giving a thumbs-up]({{ base_path }}/images/web/shipper.jpg)
- I can be a **Christian**
![Tai in a red robe with a white sash, holding a microphone and a tall staff, on stage at a church youth event beside a boy in costume]({{ base_path }}/images/web/christian.jpg)
- I can be a **Referee**
![Tai in a green shirt, smiling and holding up a red card on an outdoor court at night]({{ base_path }}/images/web/referee.jpg)
- I can be a **Lion Dancer**
![A lion dance troupe in red costumes with a red lion head, posing with a woman in a home decorated with religious statues]({{ base_path }}/images/web/lion-dancer.jpg)
- I was a **NERD**
![Tai in a propeller cap, pointing up, beside a laptop showing a stock photo of a nerd in the same pose]({{ base_path }}/images/web/nerd.jpg)
{: .contact-sheet}
