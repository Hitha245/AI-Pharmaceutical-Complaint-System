from langgraph.graph import StateGraph, END

from .state import ComplaintState
from .nodes import extract_node, validate_node, chat_node

# ---------- Complaint Extraction Graph ----------

extract_workflow = StateGraph(ComplaintState)

extract_workflow.add_node("extract", extract_node)
extract_workflow.add_node("validate", validate_node)

extract_workflow.set_entry_point("extract")
extract_workflow.add_edge("extract", "validate")
extract_workflow.add_edge("validate", END)

extract_graph = extract_workflow.compile()

# ---------- Chat Graph ----------

chat_workflow = StateGraph(ComplaintState)

chat_workflow.add_node("chat", chat_node)

chat_workflow.set_entry_point("chat")
chat_workflow.add_edge("chat", END)

chat_graph = chat_workflow.compile()