// Public settings. The anon key is meant to be public: Row Level Security protects the data.
window.DPE_CONFIG = {
  supabaseUrl: 'https://xlqxedwuekjfldblqocv.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhscXhlZHd1ZWtqZmxkYmxxb2N2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM1MTIyMjIsImV4cCI6MjEwOTA4ODIyMn0.Zht5d0iCgkWYMGVeSD4XwGFvSLvGXg4TUW3lsuQb3Xc',
  ns: 'aai:',              // prefix for rows keyed by topic id alone; this course shares the DPE database
  cohortCode: 'AAI1211',   // this course's class: 11 December 2026 webinar
  bonus: { base: '../', name: 'Digital Productivity Essentials' },   // bonus library: that course's slides and videos (the site one folder up)
  privacyVersion: 'v2-2026-11-02',
  privacyContact: 'the facilitator, Engr. Ronelle Pabellan (nelle3549@gmail.com)'
};
