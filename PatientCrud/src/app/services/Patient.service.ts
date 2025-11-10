import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Patient } from "../models/Patient";
import { environment } from "../environments/environment";

@Injectable({
  providedIn: 'root'
})

export class PatientService
{
private url = `${environment.apiUrl}/Patient`;

constructor(private http: HttpClient){};

private getHeaders(): HttpHeaders{
  return new HttpHeaders({
    'Content-Type' : 'application/json',
    'x-api-key': environment.apiKey,
  })
}

getAllPatient(): Observable<Patient[]>{
  return this.http.get<Patient[]>(this.url, {headers: this.getHeaders()});
}

setPatient(patient: Patient): Observable<Patient>{
  return this.http.post<Patient>(this.url, patient, {headers: this.getHeaders()}); 
}

getPatientById(id: number): Observable<Patient>{
  return this.http.get<Patient>(`${this.url}/${id}`, {headers: this.getHeaders()});
}

updatePatient(id: number, patient: Patient): Observable<Patient>{
 return this.http.put<Patient>(`${this.url}/${id}`, patient, {headers: this.getHeaders()});
}

deletePatient(id: number): Observable<any>{
  return this.http.delete(`${this.url}/${id}`, {headers: this.getHeaders()});
}
}