// Gère la page : date du jour, cartes de services, popup du ticket et impression.

// Liste des services affichés sur la page. Pour ajouter/retirer un service, modifier ce tableau.
const services = [
  { name: "Comptes et cartes bancaires", icon: "💳", desc: "Cartes et comptes",         wait: "5 min" },
  { name: "Service clientèle",           icon: "👨‍💼", desc: "Réclamations et renseignements", wait: "9 min" },
  { name: "Prêts et crédits",            icon: "🏦", desc: "Prêts personnels",          wait: "15 min" },
  { name: "Change de devises",           icon: "💱", desc: "Transferts internationaux", wait: "9 min" },
  { name: "Épargne et investissement",   icon: "💰", desc: "Plans d'épargne",           wait: "13 min" },
  { name: "Services aux entreprises",    icon: "🏢", desc: "Services corporate",        wait: "15 min" }
];

// Le service actuellement sélectionné, utilisé par printTicket().
let currentTicket = null;

window.addEventListener("load", function () {
  showTodayDate();
  buildServiceCards();
});

function showTodayDate() {
  const today = new Date();
  const format = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
  document.getElementById("todayDate").textContent = today.toLocaleDateString("fr-MA", format);
}

// Construit une carte par service et les ajoute à la page.
function buildServiceCards() {
  const container = document.getElementById("servicesContainer");
  services.forEach(service => {
    container.appendChild(createCardElement(service));
  });
}

function createCardElement(service) {
  const card = document.createElement("div");
  card.className = "service-card";

  card.innerHTML = `
    <div class="service-icon">${service.icon}</div>
    <h3 class="service-title">${service.name}</h3>
    <p class="service-desc">${service.desc}</p>
    <span class="service-wait">⏱️ ${service.wait}</span>
  `;

  card.onclick = function () {
    openTicketModal(service);
  };

  return card;
}

// Ouvre le popup avec le ticket du service choisi.
function openTicketModal(service) {
  const ticketNumber = generateTicketNumber();
  const currentTime = getCurrentTime();
  const currentDate = document.getElementById("todayDate").textContent;

  currentTicket = {
    name: service.name,
    wait: service.wait,
    number: ticketNumber,
    time: currentTime,
    date: currentDate
  };

  document.getElementById("serviceName").textContent = service.name;
  document.getElementById("ticketNumber").textContent = ticketNumber;
  document.getElementById("waitTimeInfo").textContent = service.wait;
  document.getElementById("currentTimeInfo").textContent = currentTime;

  document.getElementById("ticketModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("ticketModal").classList.add("hidden");
}

// Ferme le popup si on clique sur le fond sombre autour de la fenêtre.
document.addEventListener("click", function (event) {
  const modal = document.getElementById("ticketModal");
  if (event.target === modal) {
    closeModal();
  }
});

function generateTicketNumber() {
  const randomNumber = Math.floor(Math.random() * 900) + 100; // 100-999
  return "A" + randomNumber;
}

function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString("fr-MA", { hour: "2-digit", minute: "2-digit", hour12: false });
}

// Ouvre une nouvelle fenêtre avec le ticket prêt à imprimer.
function printTicket() {
  if (currentTicket === null) return;

  const printWindow = window.open("", "_blank");
  printWindow.document.write(buildTicketHTML(currentTicket));
  printWindow.document.close();
}

function buildTicketHTML(ticket) {
  return `
    <!DOCTYPE html>
    <html lang="fr" dir="ltr">
    <head>
      <meta charset="UTF-8" />
      <title>Ticket</title>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@700&display=swap" rel="stylesheet">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
          font-family: "Poppins", sans-serif;
          background: #FAF7F4;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 20px;
        }

        .ticket {
          width: 350px;
          background: white;
          border: 3px dashed #F47920;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        }

        .ticket-header {
          background: linear-gradient(135deg, #F47920, #D96210);
          color: white;
          padding: 22px;
          text-align: center;
        }

        .ticket-header h2 { font-size: 18px; margin-bottom: 4px; }
        .ticket-header p  { font-size: 12px; opacity: 0.9; }

        .ticket-body { padding: 26px 20px; text-align: center; }

        .ticket-label { font-size: 11px; color: #999; margin-bottom: 8px; }

        .ticket-number {
          font-size: 62px;
          font-weight: bold;
          color: #F47920;
          letter-spacing: 3px;
          margin: 8px 0 20px;
        }

        .ticket-info {
          background: #FFF4E8;
          padding: 15px;
          border-radius: 10px;
          text-align: left;
          margin-bottom: 15px;
        }

        .info-item {
          display: flex;
          justify-content: space-between;
          padding: 6px 0;
          border-bottom: 1px solid #eee;
          font-size: 12px;
        }
        .info-item:last-child { border-bottom: none; }

        .ticket-footer { font-size: 11px; color: #999; line-height: 1.5; }
      </style>
    </head>
    <body>
      <div class="ticket">
        <div class="ticket-header">
          <h2>Barid Cash</h2>
          <p>Agence Oujda</p>
          <h3 style="margin-top:10px;">${ticket.name}</h3>
        </div>
        <div class="ticket-body">
          <div class="ticket-label">Votre numéro de ticket</div>
          <div class="ticket-number">${ticket.number}</div>

          <div class="ticket-info">
            <div class="info-item"><span>Temps d'attente</span><span><strong>${ticket.wait}</strong></span></div>
            <div class="info-item"><span>Heure</span><span><strong>${ticket.time}</strong></span></div>
            <div class="info-item"><span>Date</span><span><strong>${ticket.date}</strong></span></div>
          </div>

          <div class="ticket-footer">Veuillez conserver ce ticket et attendre l'appel de votre numéro</div>
        </div>
      </div>

      <script>
        window.onload = function () { window.print(); };
      <\/script>
    </body>
    </html>
  `;
}
