# Application Drafts -- Mistral AI | Applied AI Forward Deployed ML Engineer (Singapore)

**Report:** [#005](../reports/005-mistral-2026-05-01.md) | **Score:** 4.2/5 | **Archetype:** AI Forward Deployed x AI Solutions Architect
**URL:** https://jobs.lever.co/mistral/6fc7ccb5-47bb-4eab-aea0-55929403315d
**Status:** DRAFTS FOR REVIEW -- copy-paste manually after editing. Nothing is submitted.

---

## 1. Cover letter / Why are you interested in this role at Mistral?

> The Forward Deployed ML Engineer JD describes the work I have actually been doing for five years -- onboard customers on APIs, deploy production use cases, run pre-sales technical, build the playbook the next customer reuses. AWS as the SA, Crypto.com Cronos as a partner ecosystem builder, dYdX as Head of Solutions for HFT and market makers. The customer profile changes; the job shape does not.
>
> Mistral is the venue I am most interested in for this work in APAC. The open-weights mission means customers can fine-tune in their own VPC, which is the deployment shape my enterprise customers actually want -- not API calls into someone else's GPUs. The APAC build-out from Singapore makes structural sense: APAC enterprise wants European AI as a counter-balance to US-only options, and the regional team needs FDEs who already know the local buyers.
>
> I am closing the LLM-specific gap with a Mistral-stack artifact this week: fine-tuning Mistral Codestral on a dYdX trading-API documentation corpus, with a published eval harness so the precision improvement on domain queries is verifiable. The artifact is in-ecosystem, not a generic OpenAI demo, because that is the credibility signal that matters.
>
> First 90 days: own two enterprise customer deployments end to end -- API onboarding, fine-tune or RAG pattern, eval harness, production rollout -- and turn each into a Mistral-Solutions-team playbook that the next FDE in APAC can fork.

---

## 2. Why are you the right fit for this role?

> Three things, each on the CV:
>
> Forward Deployed identity is already primary. AWS SA -- pre-sales architecture, customer workshops, PoCs across Analytics, AI/ML, Containers. Cronos -- partner ecosystem, EVM integration kit, 50+ DApps onboarded. dYdX -- HFT and market-maker integrations where the buyer is technical and the reliability bar is HFT-grade. The JD names FDE/SE/SA as preferred prior roles; I have all three.
>
> Production ML, not just pre-sales theater. 2 years at J&J on NLP, text-mining, search, and eval-driven precision tuning over clinical corpora. 2 years at DPG Media architecting and shipping personalization recommenders for the largest media company in BE/NL -- 12M+ MAU, feature pipelines, model serving, A/B infra. That is the boring-infra ML credibility most pre-sales engineers do not have.
>
> Pattern-builder. JD wants "deploy customer use cases, then make the next deployment 5x faster." That is the Cronos integration kit, the dYdX HFT reference client, and the AWS workshop content I have repeatedly turned into compounding assets. APAC FDE work is high-leverage because the playbooks travel; that is where I default.

---

## 3. What relevant experience do you have with LLM fine-tuning, RAG, agents, and the Mistral stack?

> Honest framing. The pre-LLM NLP work at J&J -- tokenization, entity extraction, eval pipelines on labeled corpora -- is real production NLP, but it predates the modern LLM API era. Recent fine-tune / RAG / agent work I am doing on my own time, not at the day job.
>
> I am shipping a Mistral fine-tune demo this week: Mistral Codestral fine-tuned on the dYdX trading-API documentation corpus, with a published eval suite that measures retrieval and code-completion precision against a labeled set of domain queries. PyTorch-native pipeline. Repo on github.com/gaonip; Loom walkthrough on kaizhang.be. The artifact is intentionally in the Mistral ecosystem rather than a generic OpenAI demo, so the recruiter screen has something Mistral-specific to look at.
>
> The bet: pre-sales rigor, customer-facing depth, and production ML credibility are the slow learns. Mistral SDK, fine-tuning workflows, and PyTorch surface area are 30 days of focused build, and the demo is the proof I am already there.

---

## 4. Tell us about a project or system you are proud of.

> DPG Media personalization recommenders -- 2019 to 2021, as Data Engineer at DPG / Data Minded.
>
> Situation: DPG Media is the largest media group in Belgium and the Netherlands, running a portfolio of news, lifestyle, and entertainment properties with 12M+ MAU combined. The personalization layer was inconsistent across properties -- different teams shipping different recommenders, no shared serving infrastructure, no eval discipline.
>
> Task: Build a unified personalization platform that the editorial product teams could plug into without owning the ML internals, and ship it at media-scale traffic without breaking anyone's frontend.
>
> Action: I architected and built the data platform end to end -- ingestion pipelines for behavioral and content data, a feature store that the recommender models read from, model training workflows on cloud infrastructure, and a serving layer with A/B test instrumentation so editorial product teams could measure lift directly. I worked with each property's product team to define the success metric for their domain (engagement vs session length vs return rate) and exposed those as first-class inputs to the eval pipeline rather than treating accuracy as a single global number.
>
> Result: Recommenders shipped on the largest news and lifestyle properties in BE/NL, with measurable engagement lift and zero production incidents during my tenure. The platform pattern -- feature pipelines, model serving, A/B infra, eval-as-product-metric -- became the default for new ML use cases at DPG.
>
> Reflection: Production ML lives or dies on the boring infrastructure -- feature pipelines, model serving, A/B test rigor, eval harnesses tied to actual product metrics rather than abstract accuracy. That is the same instinct I would bring to Mistral customer deployments. Fine-tuning a model is the easy part; making it survive production traffic with measurable improvement is the part that pays the bill.

---

## 5. Why are you looking to leave your current role?

> Not running from anything at dYdX -- the Head of Solutions role is a clean Staff-scope build with strong people. Running toward where the leverage is going. Crypto cycles taught me to follow leverage rather than category, and enterprise GenAI deployment is now where the leverage is. Mistral, with open-weights, APAC build-out, and the FDE archetype as a real career track, is the venue where my pre-sales arc and production ML credentials line up cleanly. Same job shape, larger blast radius, longer time horizon.

---

## 6. Salary / compensation expectations

> I am targeting $250K USD total comp as a floor and $300-500K USD as a target range. Open to SGD-denominated structure consistent with Singapore market norms, as long as the total package -- base, equity, signing bonus, relocation support -- clears the floor. What matters is the total comp and the role; happy to align on a band early so we are not optimizing on different axes.

---

## 7. Are you authorized to work in Singapore? Do you require visa sponsorship?

> I am based in Hong Kong and would relocate to Singapore for this role. I do not currently hold Singapore work authorization, but the EP (Employment Pass) path from Hong Kong is well-trodden -- 2-hour flight, no long-term sponsorship friction beyond the standard EP, and I can be onsite within 30 days of an offer. Mistral would need to sponsor the EP; happy to provide everything required to make that fast.

---

## 8. Where are you based / preferred location for this role?

> Currently in Hong Kong (HKT, UTC+8). Will relocate to Singapore for this role -- the JD specifies onsite Singapore, and I am comfortable with that. Track record of working across multiple geographies (Belgium, Netherlands, Hong Kong, regional APAC). Once relocated, I would default to the Singapore office and be available for customer onsites across APAC.

---

## 9. LinkedIn URL

> https://linkedin.com/in/kaizhizhang

---

## 10. Portfolio / website / GitHub / other

> Portfolio: https://kaizhang.be
> GitHub: https://github.com/gaonip
> X / Twitter: https://x.com/gaonipz

---

## 11. How did you hear about this role?

> Pick one:
> - "Saw it on the Mistral Lever careers board while researching APAC Applied AI teams."
> - "Through my own structured job-search pipeline -- Mistral's APAC build-out and open-weights mission put it at the top of my list."

---

## 12. Anything else you would like us to know?

> The crossover bet: I am one of the few APAC candidates who has been a customer-facing SA at AWS, run a partner ecosystem on an EVM L1, shipped production ML at media-scale, and now leads solutions for a top derivatives exchange. That covers enterprise-AI, web3, quant-finance, and large-scale media -- four domains Mistral can credibly serve in APAC. Pre-sales rigor + production ML + sophisticated-buyer experience is the FDE shape that compounds with each customer deployment, and I bring all three from day one.

---

## Notes & gotchas

- **Singapore relocation is a hard yes in this packet.** The JD is onsite-only; the EP framing in question 7 commits. If you are still on the fence, fix the answer before sending -- ambiguity reads worse than a clean "no" here.
- **The Mistral fine-tune demo MUST exist before you submit.** Question 3 and the cover letter commit to "shipping this week." Use Mistral Codestral specifically -- a generic OpenAI fine-tune will be flagged as not in-ecosystem.
- **PyTorch is a light gap.** Question 3 says "PyTorch-native pipeline" -- make sure the demo actually is. If you build it on TensorFlow, edit the answer.
- **Personalize before submitting:** the "12M+ MAU" figure for DPG and the "Codestral on dYdX trading-API docs" claim need to be things you are comfortable stating publicly. If dYdX's IP rules block referencing the trading-API docs corpus, swap to a public corpus (Bitcoin protocol docs, Ethereum yellow paper) and update both questions.
- **Master's gap.** JD lists PhD/Master's in AI/DS as preferred. Your KU Leuven EE MSc is solid but not AI-specific -- if asked, lead with the 8 years of practical data science / ML / NLP work as the equivalent. Don't apologize for the credential.
- **Highest-leverage prep item this week:** Mistral Codestral fine-tune. Forkable from the same demo base as LangChain and Cohere with the model swap.

## Question I couldn't anticipate

If the form has a question I haven't drafted, paste it here and re-run apply for an addendum.
