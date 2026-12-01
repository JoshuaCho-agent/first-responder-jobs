export const roles = ["EMT", "Firefighter", "Paramedic", "Wildland Firefighter", "Dispatcher"] as const;
export type Role = typeof roles[number];

type Source = {
  id: string;
  title: string;
  agency: string;
  location: string;
  roles: readonly Role[];
  description: string;
  url: string;
};
export type Resource = Source & { kind: "Recruitment" | "Training" };
export type Job = Source & {
  opensOn: string;
  deadline?: string;
  verifiedOn: string;
};

export const jobs: readonly Job[] = [
  {
    id: "orange-dispatch", title: "Public Safety Dispatcher", agency: "County of Orange · Probation",
    location: "Orange County", roles: ["Dispatcher"], opensOn: "2026-11-23",
    deadline: "2026-12-14T23:59:00-08:00", verifiedOn: "2026-11-30",
    description: "Public safety dispatch for the Probation Department in Orange. Recruitment establishes an eligible list for current and future positions.",
    url: "https://www.governmentjobs.com/jobs/5521863-0/public-safety-dispatcher",
  },
  {
    id: "long-beach-dispatch", title: "Public Safety Dispatcher I–IV", agency: "City of Long Beach",
    location: "Los Angeles County", roles: ["Dispatcher"], opensOn: "2026-11-06",
    verifiedOn: "2026-11-30",
    description: "Entry-level 911 dispatch recruitment in Long Beach for candidates taking the National Testing Network exam. Filing may close without notice.",
    url: "https://www.governmentjobs.com/careers/longbeach/jobs/5540518-0/public-safety-dispatcher-i-iv-9-1-1-dispatcher-entry-level-ntn-exam",
  },
];

export const resources: readonly Resource[] = [
  {id:"lafd", title:"Join LAFD", agency:"Los Angeles Fire Department", location:"Los Angeles County", roles:["Firefighter"], kind:"Recruitment", description:"Review firefighter qualifications, selection steps and candidate preparation.", url:"https://www.joinlafd.org/"},
  {id:"lacofd", title:"Firefighter trainee recruitment", agency:"Los Angeles County Fire Department", location:"Los Angeles County", roles:["Firefighter","Paramedic"], kind:"Recruitment", description:"Check trainee requirements and announcements from County Fire.", url:"https://fire.lacounty.gov/firefighter-trainee-recruitment/"},
  {id:"la-dispatch", title:"Police Service Representative", agency:"City of Los Angeles", location:"Los Angeles County", roles:["Dispatcher"], kind:"Recruitment", description:"Learn about the city’s 911 call-taking and police dispatch classification.", url:"https://personnel.lacity.gov/jobs/position-information/index.cfm?job_id=2207"},
  {id:"ocfa", title:"Join OCFA", agency:"Orange County Fire Authority", location:"Orange County", roles:["Firefighter","Paramedic"], kind:"Recruitment", description:"Explore firefighter trainee and firefighter paramedic pathways.", url:"https://www.joinocfa.org/"},
  {id:"calfire", title:"Join CAL FIRE", agency:"CAL FIRE", location:"Statewide", roles:["Firefighter","Wildland Firefighter","Paramedic"], kind:"Recruitment", description:"Find state fire classifications, hiring information and recruitment events.", url:"https://www.joincalfire.com/"},
  {id:"nifc", title:"Federal wildland fire jobs", agency:"National Interagency Fire Center", location:"Nationwide", roles:["Wildland Firefighter"], kind:"Recruitment", description:"Learn how to find and apply for federal seasonal and permanent wildfire roles.", url:"https://www.nifc.gov/about-us/working-with-us/jobs"},
  {id:"sd-ems", title:"EMS employment bulletin", agency:"County of San Diego EMS", location:"San Diego County", roles:["EMT","Paramedic"], kind:"Recruitment", description:"Find local EMS employers and their hiring portals through the county bulletin.", url:"https://www.sandiegocounty.gov/content/sdc/ems/job-bulletin/"},
  {id:"sd-fire", title:"Fire-Rescue careers", agency:"San Diego Fire-Rescue", location:"San Diego County", roles:["Firefighter","Dispatcher","Paramedic"], kind:"Recruitment", description:"Explore city hiring information and fire, EMS and emergency communications careers.", url:"https://www.sandiego.gov/fire/careers"},
  {id:"la-ems", title:"Approved EMS training programs", agency:"Los Angeles County EMS Agency", location:"Los Angeles County", roles:["EMT","Paramedic"], kind:"Training", description:"Find approved training programs for EMTs and paramedics in Los Angeles County.", url:"https://lahs.lacounty.gov/emergency-medical-services-agency/home/training-program-approvals/ems-training-programs/"},
  {id:"pti", title:"Paramedic Training Institute", agency:"Los Angeles County EMS Agency", location:"Los Angeles County", roles:["Paramedic"], kind:"Training", description:"Review the county paramedic program, prerequisites and enrollment information.", url:"https://dhs.lacounty.gov/emergency-medical-services-agency/home/paramedic-training-institute/"},
];

export function formatDeadline(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium", timeStyle: "short", timeZone: "America/Los_Angeles",
  }).format(new Date(iso)) + " PT";
}
