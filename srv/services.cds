using hospital from '../db/schema';

service HospitalService @(path: '/hospital') {
  
  // Expose Patients
  entity Patients as projection on hospital.Patients;

  // Expose Beds
  entity Beds as projection on hospital.Beds;

  // Expose Admissions with associations
  entity Admissions as projection on hospital.Admissions;

  entity Departments as projection on hospital.Departments;
}
