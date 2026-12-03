// Get offline data manager (without creating a new session)
const offline = jsPsychOfflineStorage.getOfflineDataManager("project-sprouts-tablet-study-1"); // must match dbName in experiment.js

async function init() {
  await updateStats();
  await updateSessionList();
  await checkStorage();
}

async function updateStats() {
  const sessionCount = await offline.getSessionCount();
  const completedCount = await offline.getCompletedSessionCount();
  const storage = await offline.getStorageEstimate();

  document.getElementById("session-count").textContent = sessionCount.toString();
  document.getElementById("completed-count").textContent = completedCount.toString();
  document.getElementById("storage-used").textContent =
    formatBytes(storage.usage) + " / " + formatBytes(storage.quota);
}

async function updateSessionList() {
  const sessions = await offline.getAllSessions();
  const listElement = document.getElementById("session-list");

  if (sessions.length === 0) {
    listElement.innerHTML = '<p style="color: #7f8c8d;">No sessions recorded yet.</p>';
    return;
  }

  listElement.innerHTML = sessions
    .map(
      (session) => `
    <div class="session-item">
      <div class="session-info">
        <strong>Session ${session.id.slice(0, 8)}...</strong><br>
        <small>
          Started: ${new Date(session.startTime).toLocaleString()}<br>
          Trials: ${session.trialCount} | Status: ${session.completed ? "✓ Complete" : "⚠ Incomplete"}
        </small>
      </div>
      <div class="session-actions">
        <button onclick="deleteSession('${session.id}')">Delete</button>
      </div>
    </div>
  `,
    )
    .join("");
}

async function checkStorage() {
  const warning = await offline.checkStorageWarning();
  const warningElement = document.getElementById("storage-warning");

  if (warning) {
    warningElement.innerHTML = `
      <div class="warning">
        <p><strong>⚠️ Storage Warning:</strong> Device storage is running low.
        Please export and delete old sessions to free up space.</p>
      </div>
    `;
  }
}


function convertToCSV(rows) {
  const headers = [
    ...new Set(rows.flatMap(row => Object.keys(row)))
  ];

  function escapeValue(value) {
    if (value === null || value === undefined) {
      return "";
    }

    if (typeof value === "object") {
      value = JSON.stringify(value);
    }

    return '"' + String(value).replace(/"/g, '""') + '"';
  }

  return [
    headers.map(escapeValue).join(","),
    ...rows.map(row =>
      headers.map(header => escapeValue(row[header])).join(",")
    )
  ].join("\r\n");
}

async function exportFixedCSV() {
  const sessions = await offline.getAllSessions();

  const db = await new Promise((resolve, reject) => {
    const request = indexedDB.open("project-sprouts-tablet-study-1");

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

  let trials;

  try {
    trials = await new Promise((resolve, reject) => {
      const transaction = db.transaction("trials", "readonly");
      const request = transaction.objectStore("trials").getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } finally {
    db.close();
  }

  const rows = sessions.flatMap(session =>
    trials
      .filter(trial => trial.sessionId === session.id)
      .sort((a, b) => a.trialIndex - b.trialIndex)
      .map(trial => ({
        sessionId: trial.sessionId,
        trialIndex: trial.trialIndex,
        timestamp: trial.timestamp,
        ...trial.data
      }))
  );

  if (rows.length === 0) {
    throw new Error("No trial data found.");
  }

  const csv = convertToCSV(rows);
  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `study_data_${Date.now()}.csv`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

window.exportData = async function (format) {
  try {
    if (format === "csv") {
      await exportFixedCSV();
    } else {
      await offline.exportAll(format);
    }

    alert("Data exported successfully!");
  } catch (error) {
    alert("Error exporting data: " + error.message);
  }
};


window.deleteSession = async function (sessionId) {
  if (confirm("Are you sure you want to delete this session?")) {
    await offline.deleteSession(sessionId);
    await updateStats();
    await updateSessionList();
  }
};

window.clearAllData = async function () {
  if (confirm("Are you sure? This will permanently delete ALL data!")) {
    if (confirm("This cannot be undone. Are you absolutely sure?")) {
      await offline.clearAllData();
      await updateStats();
      await updateSessionList();
      alert("All data has been cleared.");
    }
  }
};

function formatBytes(bytes) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

init();
