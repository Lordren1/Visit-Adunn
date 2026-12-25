
/* Dashboard Stats */
export const dashboardStats = [
  {
    label: "Total Enquiries",
    value: "128",
    description: "All visitor enquiries",
    icon: "lucide:message-square",
  },
  {
    label: "Pending Enquiries",
    value: "08",
    description: "Awaiting a response",
    icon: "lucide:clock",
  },
  {
    label: "Total Offerings",
    value: "12",
    description: "Published experiences",
    icon: "lucide:trees",
  },
  {
    label: "Gallery Images",
    value: "36",
    description: "Images in your gallery",
    icon: "lucide:images",
  },
];


/* Recent Enquiries */


export const recentEnquiries = [
  {
    id: 1,
    name: "Amara Okafor",
    email: "amara@example.com",
    phone: "+234 801 234 5678",
    subject: "Adun Escape",
    message: "I would like to know more about booking an escape experience at Visit Adun.",
    date: "21 Dec 2026",
    status: "New",
  },
  {
    id: 2,
    name: "David Johnson",
    email: "david@example.com",
    phone: "+234 802 345 6789",
    subject: "Dining",
    message: "Please provide more information about your dining experience.",
    date: "20 Dec 2026",
    status: "In Progress",
  },
  {
    id: 3,
    name: "Sarah Williams",
    email: "sarah@example.com",
    phone: "+234 803 456 7890",
    subject: "Wellness",
    message: "I am interested in learning more about the wellness services.",
    date: "19 Dec 2026",
    status: "Resolved",
  },
  {
    id: 4,
    name: "Michael Ade",
    email: "michael@example.com",
    phone: "+234 804 567 8901",
    subject: "Events",
    message: "I would like to enquire about hosting a private event.",
    date: "18 Dec 2026",
    status: "New",
  },
  {
    id: 5,
    name: "Grace Eze",
    email: "grace@example.com",
    phone: "+234 805 678 9012",
    subject: "General Enquiry",
    message: "I have a few questions about visiting Adun.",
    date: "17 Dec 2026",
    status: "In Progress",
  },
];




export const recentActivities = [
  {
    id: 1,
    title: "New enquiry received",
    description: "A visitor submitted an enquiry about Adun Escape.",
    time: "10 minutes ago",
    icon: "lucide:message-square",
    color: "text-blue-600",
    background: "bg-blue-50",
  },
  {
    id: 2,
    title: "Gallery updated",
    description: "New images were added to the website gallery.",
    time: "2 hours ago",
    icon: "lucide:images",
    color: "text-purple-600",
    background: "bg-purple-50",
  },
  {
    id: 3,
    title: "Offering updated",
    description: "The Wellness experience content was updated.",
    time: "Yesterday",
    icon: "lucide:trees",
    color: "text-green-700",
    background: "bg-green-50",
  },
  {
    id: 4,
    title: "Event created",
    description: "A new event was added to the events section.",
    time: "2 days ago",
    icon: "lucide:calendar-plus",
    color: "text-amber-700",
    background: "bg-amber-50",
  },
];


/* Mock Offerings */

export const offerings = [
  {
    id: 1,
    name: "Adun Escape",
    category: "Accommodation",
    description: "A relaxing escape experience surrounded by nature.",
    status: "Active",
    image: "",
    dateCreated: "10 Dec 2026",
  },

  {
    id: 2,
    name: "Dining Experience",
    category: "Dining",
    description: "An experience centred around local dining.",
    status: "Active",
    image: "",
    dateCreated: "11 Dec 2026",
  },

  {
    id: 3,
    name: "Wellness Experience",
    category: "Wellness",
    description: "A space for relaxation and personal wellness.",
    status: "Active",
    image: "",
    dateCreated: "12 Dec 2026",
  },

  {
    id: 4,
    name: "Nature Activities",
    category: "Activities",
    description: "Outdoor experiences inspired by the natural environment.",
    status: "Draft",
    image: "",
    dateCreated: "14 Dec 2026",
  },

  {
    id: 5,
    name: "Private Events",
    category: "Events",
    description: "An offering for private gatherings and special occasions.",
    status: "Inactive",
    image: "",
    dateCreated: "15 Dec 2026",
  },
]