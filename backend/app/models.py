"""Pydantic models for API request/response schemas."""

from pydantic import BaseModel
from typing import List, Optional


class ChatMessage(BaseModel):
    role: str  # "user" | "assistant" | "model"
    content: str


class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    systemInstruction: Optional[str] = None
    temperature: Optional[float] = 0.7
    useSearch: Optional[bool] = False


class Citation(BaseModel):
    title: str
    uri: str


class ChatResponse(BaseModel):
    role: str = "assistant"
    content: str
    citations: List[Citation] = []


class HealthResponse(BaseModel):
    status: str
    message: str
