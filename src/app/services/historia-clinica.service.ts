import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TipoHistorial } from '../../model/tipoHistorial';
import { API_URL } from '../app.config';
import { HistoricaClinica } from 'src/model/historiaClinica';


@Injectable({
    providedIn: 'root'
})
export class HistoriaClinicaService {

    constructor(private http: HttpClient) { }

	crearHistoriaClinica(hc: HistoricaClinica): Promise<any> {
        let c = {
            "idHistoriaClinica": hc.idHistoriaClinica,
            "idPaciente": hc.idPaciente,
            "haSidoHospitalizado": hc.haSidoHospitalizado,
            "tratamientoMedico": hc.tratamientoMedico,
            "tratamientoMedicoEsp": hc.tratamientoMedicoEsp,
            "tomandoMedicamento": hc.tomandoMedicamento,
            "tomandoMedicamentoEsp": hc.tomandoMedicamentoEsp,
            "alergico": hc.alergico,
            "alergicoEsp": hc.alergicoEsp,
            "hemorragiasTratEspecial": hc.hemorragiasTratEspecial,
            "complAnesteciaLocal": hc.complAnesteciaLocal,
            "sangraExcesivamente": hc.sangraExcesivamente,
            "probPresionArterial": hc.probPresionArterial,
            "probPresionArterialEsp": hc.probPresionArterialEsp,
            "recibidoTransfusionSanguinea": hc.recibidoTransfusionSanguinea,
            "embarazada" : hc.embarazada,
            "tomandoPastillasAnticonceptivas": hc.tomandoPastillasAnticonceptivas,
            "padeceEnfermedades": hc.padeceEnfermedades,
            "fechaUltimaVisita": hc.fechaUltimaVisita,
            "diasAlDiaCepillado": hc.diasAlDiaCepillado,
            "utilizaHiloDental": hc.utilizaHiloDental,
            "accesorioExtraHigiene": hc.accesorioExtraHigiene,
            "tratamientoDental": hc.tratamientoDental,
            "limitacionAbrirBoca": hc.limitacionAbrirBoca,
            "fuma": hc.fuma,
            "muerdeUnas": hc.muerdeUnas,
            "aprietaDientes": hc.aprietaDientes,
            "respiraPorLaBoca": hc.respiraPorLaBoca,
            "sangraEncias": hc.sangraEncias,
            "observaciones": hc.observaciones,
          };
          console.log(c)
          return new Promise<any>((resolve, reject) =>
            this.http
              .post(API_URL + "historia-clinica", c, {
                withCredentials: true,
                observe: "response",
                headers: new HttpHeaders()
                  .append("Content-Type", "application/json")
                  .append("Authorization", localStorage.getItem("auth_token")),
              })
              .toPromise()
              .then((response) => {
                resolve(response.body);
              })
              .catch((reason) => reject(reason))
          );
    }

    obtenerHistoriaClinicaDePaciente(idPaciente: number): Promise<HistoricaClinica> {
        return new Promise<HistoricaClinica>((resolve, reject) =>
          this.http
            .get(API_URL + "historia-clinica/por-paciente/" + idPaciente, {
              withCredentials: true,
              observe: "response",
              headers: new HttpHeaders()
                .append("Content-Type", "application/json")
                .append("Authorization", localStorage.getItem("auth_token")),
            })
            .toPromise()
            .then((response) => {
              resolve(response.body as HistoricaClinica);
            })
            .catch((reason) => reject(reason))
        );
      }
}
