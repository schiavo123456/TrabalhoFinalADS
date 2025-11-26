// Elementos Gerais 

const loginScreen = document.getElementById("loginScreen");
const appWrapper = document.getElementById("appWrapper");
const userRoleSelect = document.getElementById("userRole");
const btnLogin = document.getElementById("btnLogin");
const btnLogout = document.getElementById("btnLogout");
const appRoot = document.getElementById("appRoot");

let currentUser = null; // Apenas guarda o tipo de login escolhido (paciente, profissional, admin)


// Login 

btnLogin.onclick = () => {
  const role = userRoleSelect.value;

  if (!role) return;

  currentUser = role;
  loginScreen.classList.add("d-none");
  appWrapper.classList.remove("d-none");

  if (role === "paciente") renderPatientView();
  if (role === "profissional") renderProfessionalView();
  if (role === "admin") renderAdminView();
};

btnLogout.onclick = () => {
  appWrapper.classList.add("d-none");
  loginScreen.classList.remove("d-none");
  currentUser = null;
};


// Tela do Paciente 

function renderPatientView() {
  appRoot.innerHTML = `
    <div class="row g-3">

      <!-- COLUNA ESQUERDA -->
      <div class="col-lg-4">

        <!-- Dados do paciente -->
        <div class="card mb-3">
          <div class="card-header">Meus Dados</div>
          <div class="card-body">
            <p><strong>Nome:</strong> Doro Pesch</p>
            <p><strong>Idade:</strong> 45 anos</p>
            <p><strong>Plano:</strong> VidaPlus Premium</p>
            <p><strong>Contato:</strong> DoroPesch@algumacoisa.com</p>
            <button id="btnEditPatient" class="btn btn-outline-primary btn-sm w-100 mt-2">
              Editar Dados
            </button>
          </div>
        </div>

        <!-- Solicitar Agendamento -->
        <div class="card mb-3">
          <div class="card-header">Solicitar Agendamento</div>
          <div class="card-body">
            <button id="btnPatientRequestAppt" class="btn btn-primary btn-sm w-100">
              Solicitar Consulta
            </button>
          </div>
        </div>

        <!-- Minhas Consultas -->
        <div class="card">
          <div class="card-header">Minhas Consultas</div>
          <div class="card-body">

            <!-- Teleconsulta -->
            <div class="border rounded p-2 mb-3">
              <strong>Teleconsulta – Cardiologia</strong><br>
              <small class="text-muted">05/01/2026 – 14:00</small><br>
              <span class="badge bg-info mt-2">Agendada</span><br>

              <!-- Abrir Teleconsulta -->
              <button class="btn btn-primary btn-sm mt-2" onclick="openFakeTeleCall()">
                Abrir Teleconsulta
              </button>

              <!-- Ver detalhes -->
              <button class="btn btn-outline-secondary btn-sm mt-2"
                      onclick="openPatientDetails('Teleconsulta – Cardiologia', '05/01/2026 – 14:00', 'Cardiologia', 'Dr. Cliff Burton')">
                Detalhes
              </button>

              <!-- Reagendar -->
              <button class="btn btn-warning btn-sm mt-2"
                      onclick="openRescheduleModal('Teleconsulta – Cardiologia')">
                Reagendar
              </button>

              <!-- Cancelar -->
              <button class="btn btn-danger btn-sm mt-2"
                      onclick="openCancelApptModal('Teleconsulta – Cardiologia')">
                Cancelar
              </button>
            </div>

            <!-- Consulta presencial -->
            <div class="border rounded p-2 mb-3">
              <strong>Consulta Presencial – Clínico Geral</strong><br>
              <small class="text-muted">12/12/2024 – 09:00</small><br>
              <span class="badge bg-success mt-2">Concluída</span><br>

              <!-- Ver detalhes -->
              <button class="btn btn-outline-secondary btn-sm mt-2"
                      onclick="openPatientDetails('Consulta Presencial – Clínico Geral', '12/12/2024 – 09:00', 'Clínico Geral', 'Dra. Joan Jett')">
                Detalhes
              </button>
            </div>

          </div>
        </div>
      </div>

      <!-- COLUNA DIREITA – Histórico -->
      <div class="col-lg-8">
        <div class="card">
          <div class="card-header">Histórico Clínico</div>
          <div class="card-body">

            <div class="border rounded p-3 mb-3">
              <h6><strong>Exames Realizados</strong></h6>
              <ul>
                <li>Hemograma – Normal</li>
                <li>ECG – Arritmia leve</li>
                <li>Raio-X – Sem alterações</li>
              </ul>
            </div>

            <div class="border rounded p-3 mb-3">
              <h6><strong>Alergias</strong></h6>
              Dipirona (moderada)
            </div>

            <div class="border rounded p-3 mb-3">
              <h6><strong>Medicações</strong></h6>
              Losartana 50mg • Atorvastatina 10mg
            </div>

          </div>
        </div>
      </div>

    </div>
  `;

  document.getElementById("btnEditPatient").onclick = openFakePatientEditModal;
  document.getElementById("btnPatientRequestAppt").onclick = openFakeRequestAppointmentModal;
}


// Tela do Profissional 

function renderProfessionalView() {
  appRoot.innerHTML = `
    <div class="row g-3">

      <!-- COLUNA ESQUERDA -->
      <div class="col-lg-4">

        <!-- Dados -->
        <div class="card mb-3">
          <div class="card-header">Meus Dados</div>
          <div class="card-body">
            <p><strong>Nome:</strong> Dr. Cliff Burton</p>
            <p><strong>Especialidade:</strong> Cardiologia</p>
            <p><strong>CRM:</strong> 21543-RS</p>
          </div>
        </div>

        <!-- Indicadores -->
        <div class="card mb-3">
          <div class="card-header">Indicadores do Dia</div>
          <div class="card-body">
            <p><strong>Consultas:</strong> 7</p>
            <p><strong>Teleconsultas:</strong> 2</p>
            <p><strong>Pacientes Novos:</strong> 1</p>
          </div>
        </div>

        <!-- Ações -->
        <div class="card mb-3">
          <div class="card-header">Ações</div>
          <div class="card-body">
            <button class="btn btn-primary w-100 mb-2" onclick="openNewPatientModal()">Cadastrar Paciente</button>
            <button class="btn btn-outline-primary w-100 mb-2" onclick="openNewAppointmentModal()">Agendar Consulta</button>
          </div>
        </div>

        <!-- Pacientes -->
        <div class="card">
          <div class="card-header">Meus Pacientes</div>
          <div class="card-body">

            <div class="border rounded p-2 mb-3">
              <strong>Doro Pesch</strong><br>
              <small>Última consulta: 05/01/2025</small><br>
              <button class="btn btn-outline-primary btn-sm mt-2"
                onclick="openRecordEditModal('Doro Pesch')">Editar Prontuário</button>
            </div>

            <div class="border rounded p-2 mb-3">
              <strong>Rob Halford</strong><br>
              <small>Última consulta: 18/12/2024</small><br>
              <button class="btn btn-outline-primary btn-sm mt-2"
                onclick="openRecordEditModal('Rob Halford')">Editar Prontuário</button>
            </div>

          </div>
        </div>

      </div>

      <!-- COLUNA DIREITA -->
      <div class="col-lg-8">

        <!-- Agenda -->
        <div class="card mb-3">
          <div class="card-header">Agenda Semanal</div>
          <div class="card-body">
            <div class="row text-center fw-bold mb-2">
              <div class="col">Seg</div><div class="col">Ter</div><div class="col">Qua</div><div class="col">Qui</div><div class="col">Sex</div>
            </div>
            <div class="row text-center">
              <div class="col p-2 border">3</div><div class="col p-2 border">1</div><div class="col p-2 border">2</div><div class="col p-2 border">Livre</div><div class="col p-2 border">4</div>
            </div>
          </div>
        </div>

        <!-- Consultas agendadas -->
        <div class="card">
          <div class="card-header">Consultas Agendadas</div>
          <div class="card-body">

            <div class="border rounded p-3 mb-3">
              <strong>Doro Pesch — Teleconsulta</strong><br>
              <small>05/01/2026 – 14:00</small><br>
              <button class="btn btn-primary btn-sm mt-2"
                onclick="openTeleProfessional('Doro Pesch')">Iniciar Teleconsulta</button>
            </div>

            <div class="border rounded p-3 mb-3">
              <strong>Rob Halford — Presencial</strong><br>
              <small>12/01/2026 – 09:30</small><br>
              <button class="btn btn-warning btn-sm mt-2" onclick="openRescheduleModal('Rob Halford')">Alterar</button>
              <button class="btn btn-danger btn-sm mt-2" onclick="openCancelApptModal('Rob Halford')">Cancelar</button>
            </div>

          </div>

          <!-- Histórico dos Pacientes -->
          <div class="card mt-3">
            <div class="card-header">Histórico dos Pacientes</div>
            <div class="card-body">

              <div class="border p-2 rounded mb-3">
                <strong>Doro Pesch</strong><br>
                <small>Última consulta: 07/06/2025</small><br>
                <small>Condição principal: Arritmia leve</small><br>
                <button class="btn btn-outline-secondary btn-sm mt-2"
                        onclick="openHistoryModal('Doro Pesch')">
                  Ver Histórico Completo
                </button>
              </div>

              <div class="border p-2 rounded mb-3">
                <strong>Rob Halford</strong><br>
                <small>Última consulta: 18/12/2024</small><br>
                <small>Condição principal: Hipertensão</small><br>
                <button class="btn btn-outline-secondary btn-sm mt-2"
                        onclick="openHistoryModal('Rob Halford')">
                  Ver Histórico Completo
                </button>
              </div>

              <div class="border p-2 rounded mb-3">
                <strong>Janis Joplin</strong><br>
                <small>Última consulta: 22/11/2024</small><br>
                <small>Condição principal: Asma Crônica</small><br>
                <button class="btn btn-outline-secondary btn-sm mt-2"
                        onclick="openHistoryModal('Janis Joplin')">
                  Ver Histórico Completo
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  `;
}


// Tela do Administrador 

function renderAdminView() {
  appRoot.innerHTML = `
    <div class="row g-3">

      <!-- COLUNA ESQUERDA -->
      <div class="col-lg-4">

        <div class="card mb-3">
          <div class="card-header">Ações do Administrador</div>
          <div class="card-body">

            <button class="btn btn-primary w-100 mb-2" onclick="openAdminNewPatient()">
              Cadastrar Paciente
            </button>

            <button class="btn btn-outline-primary w-100 mb-2" onclick="openAdminEditPatient()">
              Editar Paciente
            </button>

            <button class="btn btn-outline-primary w-100 mb-2" onclick="openAdminNewProfessional()">
              Cadastrar Profissional
            </button>

            <button class="btn btn-outline-primary w-100 mb-2" onclick="openAdminEditProfessional()">
              Editar Profissional
            </button>

            <button class="btn btn-success w-100 mb-2" onclick="openAdminReports()">
              Gerar Relatórios
            </button>

          </div>
        </div>

        <div class="card">
          <div class="card-header">Resumo Operacional</div>
          <div class="card-body">
            <p><strong>Pacientes:</strong> 352</p>
            <p><strong>Profissionais:</strong> 48</p>
            <p><strong>Internações:</strong> 27</p>
          </div>
        </div>

      </div>

      <!-- COLUNA DIREITA – Fluxo de internações -->
      <div class="col-lg-8">

        <div class="card">
          <div class="card-header">Fluxo de Internações</div>
          <div class="card-body">
            <p><strong>Leitos Totais:</strong> 120</p>
            <p><strong>Ocupados:</strong> 87</p>
            <p><strong>Disponíveis:</strong> 33</p>

            <div class="progress mb-3">
              <div class="progress-bar bg-danger" style="width:72%">72% ocupados</div>
            </div>

            <table class="table table-bordered table-sm">
              <thead><tr><th>Nome</th><th>Leito</th><th>Diagnóstico</th><th>Entrada</th></tr></thead>
              <tbody>
                <tr><td>Ozzy Osbourne</td><td>12B</td><td>Pneumonia</td><td>02/02/2025</td></tr>
                <tr><td>Doro Pesch</td><td>03A</td><td>Crise Hipertensiva</td><td>28/01/2025</td></tr>
              </tbody>
            </table>

          </div>
        </div>

      </div>
    </div>
  `;
}



// Teleconsulta – Paciente 

function openFakeTeleCall() {
  document.getElementById("teleFakeScreen").classList.remove("d-none");
  appWrapper.classList.add("d-none");
  document.body.style.overflow = "hidden";
}

function closeFakeTeleCall() {
  document.getElementById("teleFakeScreen").classList.add("d-none");
  appWrapper.classList.remove("d-none");
  document.body.style.overflow = "auto";
}


// Teleconsulta - Profissional de Saúde 

function openTeleProfessional(name) {
  document.getElementById("teleProfPatientName").textContent = name;

  document.getElementById("teleProfessionalScreen").classList.remove("d-none");
  appWrapper.classList.add("d-none");

  document.body.style.overflow = "hidden";
}

function closeTeleProfessional() {
  document.getElementById("teleProfessionalScreen").classList.add("d-none");
  appWrapper.classList.remove("d-none");

  document.body.style.overflow = "auto";
}


// Modais 

function openFakePatientEditModal() {
  new bootstrap.Modal(document.getElementById("modalFakeEditPatient")).show();
}

function openFakeRequestAppointmentModal() {
  new bootstrap.Modal(document.getElementById("modalFakeRequestAppt")).show();
}

function openRecordEditModal(name) {
  document.getElementById("recordEditName").textContent = name;
  new bootstrap.Modal(document.getElementById("modalRecordEdit")).show();
}

function openPrescriptionModal(name) {
  document.getElementById("prescriptionName").textContent = name;
  new bootstrap.Modal(document.getElementById("modalPrescription")).show();
}

function openRescheduleModal(name) {
  document.getElementById("rescheduleName").textContent = name;
  new bootstrap.Modal(document.getElementById("modalReschedule")).show();
}

function openCancelApptModal(name) {
  document.getElementById("cancelApptName").textContent = name;
  new bootstrap.Modal(document.getElementById("modalCancelAppt")).show();
}

function openNewPatientModal() {
  new bootstrap.Modal(document.getElementById("modalNewPatient")).show();
}

function openNewAppointmentModal() {
  new bootstrap.Modal(document.getElementById("modalNewAppointment")).show();
}

function openAdminNewPatient() {
  new bootstrap.Modal(document.getElementById("modalAdminNewPatient")).show();
}

function openAdminEditPatient() {
  new bootstrap.Modal(document.getElementById("modalAdminEditPatient")).show();
}

function openAdminEditProfessional() {
  new bootstrap.Modal(document.getElementById("modalAdminEditProfessional")).show();
}

function openAdminChangePlan() {
  new bootstrap.Modal(document.getElementById("modalAdminChangePlan")).show();
}

function openPatientDetails(tipo, data, especialidade, profissional) {
  document.getElementById("detalheTipo").textContent = tipo;
  document.getElementById("detalheData").textContent = data;
  document.getElementById("detalheEspec").textContent = especialidade;
  document.getElementById("detalheProf").textContent = profissional;

  new bootstrap.Modal(document.getElementById("modalConsultaDetalhes")).show();
}

function openHistoryModal(name) {
  document.getElementById("historyPatientName").textContent = name;

  new bootstrap.Modal(document.getElementById("modalPatientHistory")).show();
}

function openAdminNewProfessional() {
  new bootstrap.Modal(document.getElementById("modalAdminNewProfessional")).show();
}

function openAdminReports() {
  new bootstrap.Modal(document.getElementById("modalAdminReports")).show();
}

  // Informações apenas para visualização
  document.getElementById("historyContent").innerHTML = `
    <h6>Consultas Recentes</h6>
    <ul>
      <li>05/06/2025 – Teleconsulta – Cardiologia</li>
      <li>12/12/2024 – Presencial – Clínico Geral</li>
      <li>02/09/2024 – Presencial – Cardiologia</li>
    </ul>

    <h6>Condições Atuais</h6>
    <ul>
      <li>Arritmia leve</li>
      <li>Hipertensão controlada</li>
    </ul>

    <h6>Medicações</h6>
    <ul>
      <li>Losartana 50mg – 1x ao dia</li>
      <li>Atorvastatina 10mg – 1x ao dia</li>
    </ul>

    <h6>Observações</h6>
    <p>Paciente apresenta evolução estável, seguindo tratamento corretamente.</p>
  `;

// Impede submit real nos formulários
document.addEventListener("submit", (e) => e.preventDefault());
