const leads = [
  {
    id: 1,
    name: 'Linda Parker',
    contact: 'Daughter: Emily Parker',
    source: 'A Place for Mom',
    referralSite: 'A Place for Mom review/referral page',
    reviewSites: ['Google Reviews', 'Yelp'],
    appointment: 'Tomorrow at 10:00 AM',
    initialNotes: 'Family needs help after mom’s fall. Concerned about safety, bathing, meal prep, and overnight monitoring.',
    assessmentNotes: 'Assessment completed. Client liked caregiver compatibility but wants to discuss budget with siblings.',
    careNeeds: ['Fall risk', 'Bathing assist', 'Meal prep', 'Overnight care'],
    status: 'Assessment booked'
  },
  {
    id: 2,
    name: 'Robert Chen',
    contact: 'Spouse: Mei Chen',
    source: 'Yelp',
    referralSite: 'Yelp paid lead page',
    reviewSites: ['Yelp', 'Google Reviews'],
    appointment: 'Friday at 2:30 PM',
    initialNotes: 'Spouse asked about dementia experience, Mandarin-speaking caregivers, and flexible weekday shifts.',
    assessmentNotes: 'Assessment completed. Not closed because family is comparing two agencies.',
    careNeeds: ['Dementia care', 'Mandarin preferred', 'Companionship', 'Flexible schedule'],
    status: 'Client not closed'
  }
];

let selectedLeadId = 1;
let bookedCount = 0;
let notClosedCount = 0;
const $ = s => document.querySelector(s);
const logs = [];

function lead(){ return leads.find(l => l.id === selectedLeadId); }
function addLog(text){
  const time = new Date().toLocaleTimeString([], {hour:'numeric', minute:'2-digit'});
  logs.unshift(`<div class="log"><b>${time}</b> — ${text}</div>`);
  $('#activityLog').innerHTML = logs.join('');
  $('#bookedCount').textContent = bookedCount;
  $('#notClosedCount').textContent = notClosedCount;
}

function renderLeadSelect(){
  $('#leadSelect').innerHTML = leads.map(l => `<option value="${l.id}">${l.name} — ${l.source}</option>`).join('');
  $('#leadSelect').value = selectedLeadId;
}

function renderLead(){
  const l = lead();
  $('#leadCard').innerHTML = `
    <div class="info-card">
      <h3>${l.name}</h3>
      <p><b>${l.contact}</b></p>
      <div class="info-grid">
        <p><b>Lead source</b><br>${l.source}</p>
        <p><b>Assessment</b><br>${l.appointment}</p>
        <p><b>Status</b><br>${l.status}</p>
        <p><b>Referral site</b><br>${l.referralSite}</p>
      </div>
      <div>${l.careNeeds.map(n => `<span class="pill">${n}</span>`).join('')}<span class="pill orange">${l.source}</span></div>
    </div>`;
  buildMessage('Email');
}

function initialEmail(l){ return `Subject: Confirming your care assessment for ${l.name}\n\nHi ${l.contact.split(':')[1].trim()},\n\nThank you for speaking with us today. We have your assessment scheduled for ${l.appointment}.\n\nBased on our call, we understand the priorities are: ${l.careNeeds.join(', ')}. We’ll use the assessment to recommend the safest care plan and answer questions about scheduling, caregiver fit, and cost.\n\nBefore we meet, you can also review what families say about us here:\n- ${l.reviewSites.join('\n- ')}\n\nBecause you found us through ${l.source}, here is the related referral/review page: ${l.referralSite}.\n\nWe look forward to meeting you.\n\nBest,\nCare Team`; }
function initialText(l){ return `Hi ${l.contact.split(':')[1].trim()}, confirming ${l.name}'s care assessment for ${l.appointment}. We’ll review ${l.careNeeds.join(', ')} and answer questions. Reviews: ${l.reviewSites.join(' + ')}. ${l.source} link: ${l.referralSite}.`; }
function followEmail(l){ return `Subject: Following up after ${l.name}'s care assessment\n\nHi ${l.contact.split(':')[1].trim()},\n\nThank you for meeting with us for ${l.name}'s assessment. Based on the assessment, the biggest care priorities are: ${l.careNeeds.join(', ')}.\n\nI know you’re still deciding. Families often choose us because we help match caregivers around personality, schedule, safety needs, and communication preferences.\n\nHelpful links:\n- Google Reviews\n- Yelp Page\n- ${l.source} referral page: ${l.referralSite}\n\nIf helpful, we can also send a sample weekly schedule and estimated care plan.\n\nBest,\nCare Team`; }
function followText(l){ return `Hi ${l.contact.split(':')[1].trim()}, thank you again for completing ${l.name}'s assessment. I wanted to follow up professionally with the care priorities we discussed: ${l.careNeeds.join(', ')}. Reviews/Yelp + ${l.source} page can help as you decide. Would you like a sample schedule?`; }

function buildMessage(channel){
  const l = lead();
  const mode = $('#previewTitle').dataset.mode || 'initial';
  const isEmail = channel === 'Email';
  $('#previewTitle').textContent = mode === 'assessment' ? 'Assessment follow-up preview' : 'Initial call confirmation preview';
  $('#messagePreview').value = mode === 'assessment' ? (isEmail ? followEmail(l) : followText(l)) : (isEmail ? initialEmail(l) : initialText(l));
}

$('#leadSelect').addEventListener('change', e => { selectedLeadId = Number(e.target.value); renderLead(); addLog(`Opened lead profile for ${lead().name}.`); });
$('#channelSelect').addEventListener('change', e => buildMessage(e.target.value));
$('#triggerBooked').addEventListener('click', () => { $('#previewTitle').dataset.mode = 'initial'; buildMessage($('#channelSelect').value); addLog(`Trigger received: assessment booked for ${lead().name}. Confirmation workflow prepared.`); });
$('#triggerNotClosed').addEventListener('click', () => { $('#previewTitle').dataset.mode = 'assessment'; buildMessage($('#channelSelect').value); addLog(`Trigger received: ${lead().name} assessment completed but client not closed. Follow-up campaign prepared.`); });
$('#sendInitial').addEventListener('click', () => { bookedCount++; $('#previewTitle').dataset.mode = 'initial'; buildMessage($('#channelSelect').value); addLog(`Sent personalized appointment confirmation email + text for ${lead().name}, including reviews and ${lead().source} referral page.`); });
$('#sendAssessment').addEventListener('click', () => { notClosedCount++; $('#previewTitle').dataset.mode = 'assessment'; buildMessage($('#channelSelect').value); addLog(`Started professional follow-up campaign for ${lead().name}, including Yelp, reviews, and ${lead().source} referral page.`); });

renderLeadSelect();
renderLead();
addLog('Sales automation demo ready. Select a lead or trigger a workflow.');
