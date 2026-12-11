export const baridHelpRoot = '/services/barid-help';
export const groups = [
  {
    "name": "Getting Started",
    "ids": [
      "01",
      "02",
      "03",
      "04",
      "05"
    ],
    "icon": "fa-flag"
  },
  {
    "name": "Ticket Management",
    "ids": [
      "06",
      "07",
      "08",
      "09",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16",
      "17"
    ],
    "icon": "fa-ticket"
  },
  {
    "name": "Employee Services",
    "ids": [
      "18",
      "19",
      "20",
      "21",
      "22"
    ],
    "icon": "fa-users"
  },
  {
    "name": "Collaboration",
    "ids": [
      "23",
      "24",
      "25",
      "26",
      "27",
      "28"
    ],
    "icon": "fa-comments"
  },
  {
    "name": "Scheduling",
    "ids": [
      "29",
      "30",
      "31",
      "32"
    ],
    "icon": "fa-calendar"
  },
  {
    "name": "Communication",
    "ids": [
      "33",
      "34",
      "35"
    ],
    "icon": "fa-envelope"
  },
  {
    "name": "Administration",
    "ids": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41"
    ],
    "icon": "fa-gear"
  },
  {
    "name": "Reference",
    "ids": [
      "42",
      "43"
    ],
    "icon": "fa-circle-question"
  }
];
export const faqs = [
  {
    "q": "How do I sign in to Barid-IN?",
    "a": "Open the application link from the cover page. Enter the email address and password issued by your organization, checking spelling and keyboard case. Select Sign in. After successful authentication, use the dashboard and menu associated with your account role. If your organization has not created an account, contact its administrator rather than attempting to use another person’s credentials.",
    "ids": [
      "01"
    ]
  },
  {
    "q": "What can an administrator see on the dashboard?",
    "a": "Begin each workday by reviewing open and unassigned work. Check tickets awaiting acceptance, items requiring action and escalations. Use the ticket list or incident queue to open the records behind a concerning metric. Compare SLA performance and the status/priority charts to decide which queue needs attention. Review pending employee requests and projects separately from ticket work.",
    "ids": [
      "02"
    ]
  },
  {
    "q": "Where can employees find their assigned work?",
    "a": "Use Create a ticket to report a problem or request a service. Review the recently updated ticket list and open an item to read its description and current status. Check the acceptance and response indicators to identify assigned work or questions requiring an answer. Open My tasks and My active projects to review deadlines and associated responsibilities. Read the latest notification before starting work.",
    "ids": [
      "03"
    ]
  },
  {
    "q": "Why is my new dashboard empty?",
    "a": "Confirm the account name and role at the top of the screen. Create a test request only if your organization permits it, or ask an administrator to assign an appropriate training ticket. Open the Incidents or Workspace section to see the available personal queues. Use Messages to contact an authorized colleague and the service catalogue to discover available request types.",
    "ids": [
      "04"
    ]
  },
  {
    "q": "How do I add or manage an employee account?",
    "a": "Open Business applications and choose People. Search for a person or use the department and role filters to narrow the list. Administrators can choose Add person to create a new account, enter the required identity and contact details, and select the correct role and department. Open an existing account to review its configuration, update details, reset access or deactivate it if permitted.",
    "ids": [
      "05"
    ]
  },
  {
    "q": "How do I use the visual task board?",
    "a": "Choose Visual task boards from the top navigation. Use the status tabs, search and available filters to isolate the queue you need. Scan the column headings and individual cards for priority, ticket reference and assigned owner. Open a card to read the full details and use the permitted action buttons to update the record. Switch to List view if you need to compare many fields at once.",
    "ids": [
      "06"
    ]
  },
  {
    "q": "How can I find a specific ticket?",
    "a": "Open Incidents and select All incidents or My incidents according to your role. Enter the reference or a keyword in the search box. Use status, priority, category, assignee and date filters as needed. Review the returned rows and open the matching ticket. Authorized staff may select multiple tickets and use supported bulk actions for assignment, status or priority changes.",
    "ids": [
      "07"
    ]
  },
  {
    "q": "Where can I find escalated or SLA-breached tickets?",
    "a": "Choose Report an incident to begin a new request. Use Unassigned to identify work without an owner, Assigned to me to review personal responsibility, and In progress for active work. Open Pending when following up on blocked items. Administrators should inspect Escalated and SLA breached queues for items needing intervention. Use Resolved and Closed to check completed work and historical outcomes.",
    "ids": [
      "08"
    ]
  },
  {
    "q": "How do I star or watch a ticket?",
    "a": "Open the relevant ticket and use the star control to add it to Favorites. Choose Favorites from the navigation bar and select Starred tickets to return to the record. Remove the star when the shortcut is no longer useful. Choose Tickets I am watching to review the work you follow and open its details. Use search and filters if the list grows.",
    "ids": [
      "09"
    ]
  },
  {
    "q": "How do I create a new ticket?",
    "a": "Choose Incidents → Report an incident or Create a ticket on the dashboard. Select the appropriate ticket type and requester. Enter a concise short description, then explain the issue, its impact and relevant context in the detailed description. Select category and subcategory; attach relevant permitted evidence. Set priority or impact/urgency where exposed. Choose an eligible assignee or team if authorized, otherwise use the configured routing. Review the form and submit.",
    "ids": [
      "10"
    ]
  },
  {
    "q": "How do I assign a ticket to an employee?",
    "a": "Open the ticket from the incident list, board or notification. Read the description and check the requester, priority and category. Inspect the assignment and acceptance state. Authorized staff can choose Assign or Reassign and select an eligible team or employee. Review the SLA deadline before selecting the next action. Add a clear operational note if the assignment needs context.",
    "ids": [
      "11"
    ]
  },
  {
    "q": "Why is an assigned ticket missing from my dashboard?",
    "a": "Sign in as the assigned employee and check the dashboard, notifications and Assigned to me queue. If the ticket is missing, confirm the correct employee, company scope and filters. If the ticket appears but email does not, check Email Management separately.",
    "ids": [
      "12"
    ]
  },
  {
    "q": "How do I accept or decline a ticket?",
    "a": "Open a ticket assigned to you and read the entire request. Check whether you can handle the issue and whether its category and priority are appropriate. Select Accept ticket to acknowledge ownership. If you cannot take the assignment, choose Decline and supply the required reason. Use a factual explanation that helps the administrator reroute the request.",
    "ids": [
      "13"
    ]
  },
  {
    "q": "How do I start work and resolve a ticket?",
    "a": "Select Start work when investigation or execution begins. Use Update progress to record meaningful milestones, findings or remaining work. If further information is required, send a requester-visible reply and set the ticket pending when appropriate. Resume work once the dependency is removed. When the solution has been delivered, use Resolve and enter a clear resolution note.",
    "ids": [
      "14"
    ]
  },
  {
    "q": "How can I reassign a ticket?",
    "a": "Open the ticket as an authorized staff member and select Reassign. Search the eligible employee or team list and select the new owner. Check the proposed assignment against the ticket’s category, skills required and current workload. Confirm the change and add an appropriate handover note when necessary. Inform the new assignee through the applicable ticket workflow.",
    "ids": [
      "15"
    ]
  },
  {
    "q": "What is the difference between a reply and an internal note?",
    "a": "Use a requester-visible reply for information the requester needs. Use an internal note only for authorized internal staff context. Review the conversation and SLA deadline before posting; do not include secrets or unnecessary personal information.",
    "ids": [
      "16"
    ]
  },
  {
    "q": "How do I use My Workspace?",
    "a": "Open Workspace from the top navigation. Review the summary indicators and choose the involvement tab that fits your purpose. Use the search and available status, priority and type filters to locate work. Open a row to inspect the latest conversation and action panel. Use the assigned tab for work you own, and the raised tab for requests you submitted.",
    "ids": [
      "17"
    ]
  },
  {
    "q": "How do I manage tasks and employee requests?",
    "a": "Open Business applications → To-do. Choose the tasks tab and the appropriate My, Team or All scope if available. Create an authorized task with a title, assignee, priority and due date, then update its status or notes as work progresses. For employee requests, open Requests & leave and choose New request. Select the type, add a reason and dates where required, and submit. Authorized HR or admin reviewers can open pending requests and approve or reject them.",
    "ids": [
      "18"
    ]
  },
  {
    "q": "Where are the business applications?",
    "a": "Open the top-right Menu, choose All and select Business applications. Locate the tile for the feature you need: incidents, service requests, questions, changes, tickets, boards, workspace, projects, To-do, reports, People, Messages, knowledge, service catalogue, activity log or configuration. Select the module to open its own interface. Return to the launcher when switching between different types of work.",
    "ids": [
      "19"
    ]
  },
  {
    "q": "How do I request a service from the catalogue?",
    "a": "Open Menu → All → Service catalogue. Browse the categories or use the search field to find the service needed. Expand or select a relevant category and choose the most suitable subcategory. Begin the associated request, verify the preselected classification, provide the required requester and description details, and attach permitted evidence if needed. Review the form before submitting.",
    "ids": [
      "20"
    ]
  },
  {
    "q": "How do I use the Employee Centre?",
    "a": "Open Menu → All → Employee centre. Review the personal ticket indicators and recent records. Select Request a service to browse the catalogue and submit a categorized request. Use the leave/request shortcut to review or raise an employee request where available. Open Message HR to communicate with the relevant staff through the available messaging interface. Use knowledge links to review existing guidance before raising a duplicate issue.",
    "ids": [
      "21"
    ]
  },
  {
    "q": "How can I find knowledge base articles?",
    "a": "Open Menu → All → Knowledge or the corresponding Business applications tile. Search for the subject or browse the available categories. Open the article that best matches your problem and read the instructions before acting. If the guidance resolves the issue, no new ticket may be necessary. If it does not, submit a ticket with the steps already attempted. Authorized admin and HR users can create or update articles through the available controls.",
    "ids": [
      "22"
    ]
  },
  {
    "q": "How do I start a direct chat?",
    "a": "Open the message icon in the top bar or Business applications → Messages. Search for the intended colleague or select an existing conversation. Read the conversation history to confirm you have the correct recipient. Type a clear message in the composer and select Send. When coordinating an existing incident, include its reference so the recipient can locate the official record.",
    "ids": [
      "23"
    ]
  },
  {
    "q": "How do I make a voice or video call?",
    "a": "Open a direct conversation with the colleague you intend to call. Select the phone or video icon as appropriate. Allow microphone or camera permission if the browser requests it. The call window displays the ringing state while the other participant is notified. Use the available microphone, camera and end-call controls. If the colleague is unavailable, end the call and send a message instead.",
    "ids": [
      "25"
    ]
  },
  {
    "q": "How do I accept or decline an incoming call?",
    "a": "When the incoming call appears, verify the caller and whether you are available. Select Accept if you want to join the call, and grant the appropriate microphone or camera permission if prompted. Select Decline if you are unable to participate. If you decline a work-related call, send a short message when appropriate to explain how the colleague can contact you.",
    "ids": [
      "26"
    ]
  },
  {
    "q": "How do I use in-call controls and call history?",
    "a": "During a call, use the microphone button to mute when not speaking and the camera button to turn video on or off. If the other participant cannot hear you, check whether the microphone is muted and whether the browser has permission. Use the red end-call control to leave. Open the Calls tab in the messaging area to review available call history entries.",
    "ids": [
      "28"
    ]
  },
  {
    "q": "Where can I view my calendar?",
    "a": "Open Menu → All → Schedule calendar. Navigate to the month and day you need, then select a date to review its events. Open an existing meeting to see its details. Use Schedule a meeting or Add when creating a new event. Review the saved schedule and alerts where those views are available. Check the displayed date and time carefully before planning an activity.",
    "ids": [
      "29"
    ]
  },
  {
    "q": "How do I schedule a meeting?",
    "a": "Open Schedule a meeting from the calendar. Enter a meaningful title and choose the event type. Set the date, start and end times, and provide a location or meeting link as appropriate. Add an agenda describing the purpose of the meeting. Select reminder timing, visibility and intended invitees from the available options. Check for conflicts and review the details before choosing Schedule & invite.",
    "ids": [
      "30"
    ]
  },
  {
    "q": "How do meeting invitations and reminders work?",
    "a": "Open an invitation from the calendar or notification. Read the meeting title, date, start and end times, agenda and location or link. Use the available attendance response to communicate your decision. Save the event or configure the available reminder controls if needed. If an alert is no longer useful, use the supported dismissal or snooze action. Contact the organizer if essential information is missing.",
    "ids": [
      "32"
    ]
  },
  {
    "q": "Where can I see notifications?",
    "a": "Select the notification bell in the top navigation. Read the most recent alerts and open the one relevant to your work. Follow its linked record and verify the details before taking action. Use View all notifications to inspect the full list and mark alerts as read where supported. Check notifications alongside dashboard indicators, especially when waiting for an assignment or request decision.",
    "ids": [
      "33"
    ]
  },
  {
    "q": "How do I send bulk mail?",
    "a": "Open Menu → Bulk Mailing. Select recipients and verify the intended To, CC and BCC groups. Choose an optional template, write the subject and message, and attach permitted files if required. Review the preview, recipient count and message content before confirming the campaign. Use BCC where appropriate to protect recipient information. After submission, open Email Management to review the resulting jobs.",
    "ids": [
      "34"
    ]
  },
  {
    "q": "How can I check email delivery status?",
    "a": "Open Email Management if authorized. Find the relevant email job and check its recipient, status, attempts and error information. A sent status indicates provider acceptance, not guaranteed inbox delivery. Correct the underlying issue before retrying.",
    "ids": [
      "35"
    ]
  },
  {
    "q": "Why can I not access some modules?",
    "a": "Access depends on the account role, organization scope and permissions. The top-right menu exposes authorized modules. Bulk Mailing and Email Management require an administrator or mail.send permission in the supplied source. Ask your administrator to review your account if a required feature is missing.",
    "ids": [
      "36"
    ]
  },
  {
    "q": "What are ticket priorities and SLA deadlines?",
    "a": "At triage, confirm the issue type, requester, classification and impact. Select an appropriate priority from Critical, High, Medium and Low, using the applicable organizational criteria. Assign an eligible owner, monitor acceptance and start work. Record updates and use pending only when appropriate. Before resolving, document what was done and verify the outcome. A requester or authorized user can confirm closure or reopen according to the permitted transitions.",
    "ids": [
      "37"
    ]
  },
  {
    "q": "How do projects and related tasks work?",
    "a": "Open Business applications → Projects. Select an existing project to review its status, members and associated work. If authorized to create a project, enter the required information, identify the appropriate participants and save it. When creating a related ticket, choose the relevant project where available. Use To-do to maintain the associated tasks, assignees, priorities and due dates. Review linked records rather than relying solely on the project summary.",
    "ids": [
      "38"
    ]
  },
  {
    "q": "How can I view reports and activity logs?",
    "a": "Open Business applications → Reports, select the report that answers your operational question and set the relevant period. Run the report and review the resulting records or totals. Export CSV where available for authorized analysis. Compare like-for-like date ranges and filters when reviewing performance. To investigate a specific change, authorized staff can open Activity log and inspect its actor, action, entity and time information.",
    "ids": [
      "39"
    ]
  },
  {
    "q": "How do administrators configure the helpdesk?",
    "a": "Open Business applications → Configuration. Start by reviewing the organization and branding. Create or validate departments and teams, including appropriate leads and membership. Review active employee accounts and their roles. Configure ticket categories and subcategories so common services can be classified accurately. Set assignment rules for the appropriate category, team or owner, then configure SLA policies according to the organization’s service commitments. Review notification and email settings and the roles/permissions tabs.",
    "ids": [
      "40"
    ]
  },
  {
    "q": "Why did an employee not receive a ticket email?",
    "a": "Check the employee’s correct email address, assignment, in-app notification and the corresponding job in Email Management. An administrator should verify SMTP configuration and mail worker availability, then check the recipient inbox and spam folder. Correct failures before retrying. The supplied source uses SMTP; Resend delivery was not verified.",
    "ids": [
      "41"
    ]
  },
  {
    "q": "How can I test an administrator-to-employee workflow?",
    "a": "The administrator opens Report an incident, enters a clear description, selects a networking category and appropriate priority, chooses the requester and assigns an eligible employee. After submission, the administrator records the reference and checks the ticket detail. The employee signs in, opens the notification or assigned queue, confirms the reference and accepts the assignment. The employee starts work, records investigation progress and requests further information if needed. Once the issue is fixed, the employee records the solution and resolves the ticket. The requester or authorized staff reviews the result and closes it, or reopens it if the issue remains.",
    "ids": [
      "42"
    ]
  },
  {
    "q": "What should I do if Barid-IN is not working?",
    "a": "For sign-in failures, verify the organization email and account status, then ask an administrator to reset access if necessary. For a missing ticket, confirm the requester, assignee, company scope and filters. For missing Bulk Mailing, verify the administrator role or mail.send permission and check the right-side Menu. For missing email, inspect queued or failed jobs, address, preferences, SMTP setup and the spam folder. For call issues, check microphone and camera permissions, available devices, browser and connectivity. For meetings, verify the invitee list and event date. For an unbuilt or unknown route, the source includes a 404 - page not found ERROR screen with navigation back to the dashboard or previous page.",
    "ids": [
      "43"
    ]
  }
];
