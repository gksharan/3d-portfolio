---
title: Multimodal RAG – Conversational AI for PDF Understanding
year: 2026
role: Retrieval pipeline and Streamlit application
tags: [RAG, LangChain, Groq, Hugging Face, FAISS, Streamlit]
link: https://multimodal-rag-project.streamlit.app/
---

## Project

A conversational application that retrieves information from PDF documents, including text, tables, and images.

## Approach

- Used Unstructured to extract content from PDF files.
- Combined Groq LLMs and Hugging Face embeddings with LangChain's MultiVectorRetriever and FAISS for semantic retrieval.
- Added page-level source attribution to answers.
- Built a Streamlit interface with persistent document indexing and chat history.

## Stack

Python, LangChain, Groq, Hugging Face, FAISS, Unstructured, and Streamlit.
