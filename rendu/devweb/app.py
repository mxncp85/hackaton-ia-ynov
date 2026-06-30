"""
TechCorp Financial Assistant — Interface de chat
Lancement : python app.py  (depuis rendu/devweb/)
"""

import json
import os
import urllib.error
import urllib.request
from datetime import datetime

import streamlit as st

OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://localhost:11434")
MODEL = os.environ.get("OLLAMA_MODEL", "phi3-financial")
CHAT_API = f"{OLLAMA_URL}/api/chat"
TAGS_API = f"{OLLAMA_URL}/api/tags"


def check_connection() -> tuple[bool, str]:
  try:
    req = urllib.request.Request(TAGS_API, method="GET")
    with urllib.request.urlopen(req, timeout=5) as resp:
      data = json.loads(resp.read().decode("utf-8"))
    models = [m["name"] for m in data.get("models", [])]
    if not models:
      return False, "Serveur OK mais aucun modèle chargé"
    return True, f"Connecté — {len(models)} modèle(s) : {', '.join(models[:3])}"
  except urllib.error.URLError as e:
    return False, f"Déconnecté — {e.reason}"
  except Exception as e:
    return False, f"Erreur — {e}"


def stream_chat(messages: list):
  payload = json.dumps({
    "model": MODEL,
    "messages": messages,
    "stream": True,
  }).encode("utf-8")
  req = urllib.request.Request(
    CHAT_API,
    data=payload,
    headers={"Content-Type": "application/json"},
    method="POST",
  )
  with urllib.request.urlopen(req, timeout=120) as resp:
    for line in resp:
      if not line.strip():
        continue
      chunk = json.loads(line.decode("utf-8"))
      token = chunk.get("message", {}).get("content", "")
      if token:
        yield token
      if chunk.get("done"):
        break


st.set_page_config(
  page_title="TechCorp Financial Assistant",
  page_icon="💰",
  layout="wide",
)

st.title("💰 TechCorp Financial Assistant")
st.caption("Assistant financier — connecté à Ollama (phi3-financial)")

if "messages" not in st.session_state:
  st.session_state.messages = []

connected, status_msg = check_connection()

with st.sidebar:
  st.header("État du serveur")
  if connected:
    st.success(status_msg)
  else:
    st.error(status_msg)
    st.info(f"URL configurée : `{OLLAMA_URL}`\n\nLancez `rendu/infra/start.ps1` puis réessayez.")

  if st.button("🔄 Vérifier la connexion"):
    st.rerun()

  st.divider()
  st.header("Paramètres")
  st.text(f"Modèle : {MODEL}")
  st.text(f"API : {OLLAMA_URL}")

  if st.button("🗑️ Effacer l'historique"):
    st.session_state.messages = []
    st.rerun()

  st.divider()
  st.markdown("**Exemples de questions**")
  examples = [
    "Qu'est-ce que le ratio P/E ?",
    "Comment diversifier un portefeuille ?",
    "Expliquez la politique monétaire.",
  ]
  for ex in examples:
    if st.button(ex, key=f"ex_{ex[:20]}"):
      st.session_state.pending = ex

for msg in st.session_state.messages:
  with st.chat_message(msg["role"]):
    st.markdown(msg["content"])
    if msg.get("time"):
      st.caption(msg["time"])

pending = st.session_state.pop("pending", None)
user_input = st.chat_input("Posez votre question financière...") or pending

if user_input and connected:
  now = datetime.now().strftime("%H:%M:%S")
  st.session_state.messages.append({
    "role": "user",
    "content": user_input,
    "time": now,
  })
  with st.chat_message("user"):
    st.markdown(user_input)
    st.caption(now)

  api_messages = [
    {"role": m["role"], "content": m["content"]}
    for m in st.session_state.messages
  ]

  with st.chat_message("assistant"):
    try:
      response = st.write_stream(stream_chat(api_messages))
    except Exception as e:
      response = f"Erreur lors de la génération : {e}"
      st.error(response)

  st.session_state.messages.append({
    "role": "assistant",
    "content": response,
    "time": datetime.now().strftime("%H:%M:%S"),
  })

elif user_input and not connected:
  st.warning("Impossible d'envoyer un message : serveur déconnecté.")
