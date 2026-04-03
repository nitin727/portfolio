import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabase = createClient(
  "https://ofjjpntwusmqhwofujmk.supabase.co",
  "sb_publishable_DOan05DLUiVL2PdcerX2GA_cQmczxhG"
);

const tableBody = document.getElementById("table-body");

// 📥 Fetch messages
async function loadMessages() {
  const { data, error } = await supabase
    .from("contacts")
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    console.error(error);
    return;
  }

  tableBody.innerHTML = "";

  data.forEach((msg) => {
    const row = `
      <tr>
        <td>${msg.name}</td>
        <td>${msg.email}</td>
        <td>${msg.message}</td>
        <td>
          <button onclick="deleteMsg(${msg.id})">Delete</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// 🗑 Delete message
window.deleteMsg = async (id) => {
  await supabase.from("contacts").delete().eq("id", id);
  loadMessages();
};

// Load on start
loadMessages();