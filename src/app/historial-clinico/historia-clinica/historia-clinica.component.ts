import { Component, Inject,OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { HistoricaClinica } from 'src/model/historiaClinica';
import { HistoriaClinicaService } from 'src/app/services/historia-clinica.service';
import { UtilService } from 'src/app/services/util.service';
import { Paciente } from './../../../model/paciente';

@Component({
  selector: 'app-historia-clinica',
  templateUrl: './historia-clinica.component.html',
  styleUrls: ['./historia-clinica.component.css']
})
export class HistoriaClinicaComponent implements OnInit {

  paciente: Paciente = new Paciente();
  cargando: boolean = false;
  creando: boolean = false;
  verCampoSolicitud: boolean = false;
  historiaClinica: HistoricaClinica = new HistoricaClinica();


  inputhaSidoHospitalizado: string = "";
  inputtratamientoMedico: string = "";
  inputtomandoMedicamento: string = "";
  inputalergico: string = "";
  inputhemorragiasTratEspecial: string = "";
  inputcomplAnesteciaLocal: string = "";
  inputsangraExcesivamente: string = "";
  inputprobPresionArterial: string = "";
  inputrecibidoTransfusionSanguinea: string = "";
  inputembarazada: string = "";
  inputTomandoPastillasAnticonceptivas: string = "";
  inpututilizaHiloDental: string = "";
  inputaccesorioExtraHigiene: string = "";
  inputtratamientoDental: string = "";
  inputlimitacionAbrirBoca: string = "";
  inputfuma: string = "";
  inputmuerdeUnas: string = "";
  inputaprietaDientes: string = "";
  inputrespiraPorLaBoca: string = "";
  inputsangraEncias: string = "";

  padeceEnfermedades1: boolean = false;
  padeceEnfermedades2: boolean = false;
  padeceEnfermedades3: boolean = false;
  padeceEnfermedades4: boolean = false;
  padeceEnfermedades5: boolean = false;
  padeceEnfermedades6: boolean = false;
  padeceEnfermedades7: boolean = false;
  padeceEnfermedades8: boolean = false;
  padeceEnfermedades9: boolean = false;
  padeceEnfermedades10: boolean = false;
  padeceEnfermedades11: boolean = false;
  padeceEnfermedades12: boolean = false;
  padeceEnfermedades13: boolean = false;


  constructor(
    public dialogRef: MatDialogRef<HistoriaClinicaComponent>,
    private historiaClinicaService: HistoriaClinicaService,
    private utilService: UtilService,
    @Inject(MAT_DIALOG_DATA) public data: any) { 
    this.creando = data.creando;
      this.paciente = data.paciente;
      console.log('idPaciente:'+this.paciente.idPaciente);
      this.historiaClinica.idPaciente = this.paciente.idPaciente;
    this.verCampoSolicitud = data.verCampoSolicitud;
    if (!this.creando) {
      this.obtenerHistoriaClinica();
    }
    }

  ngOnInit(): void {
  }

  cerrar(accion: string = "") { this.dialogRef.close(accion); }

  crear(){

    this.cargando = true;
    console.log(this.historiaClinica);
    this.historiaClinica.padeceEnfermedades = "";
    this.historiaClinica.padeceEnfermedades += (this.padeceEnfermedades1 ? (this.historiaClinica.padeceEnfermedades.length > 0 ? "," : "") + "Fiebre reumatica" : "");
    this.historiaClinica.padeceEnfermedades += (this.padeceEnfermedades2 ? (this.historiaClinica.padeceEnfermedades.length > 0 ? "," : "") + "Lesiones cardiacas congenitas" : "");
    this.historiaClinica.padeceEnfermedades += (this.padeceEnfermedades3 ? (this.historiaClinica.padeceEnfermedades.length > 0 ? "," : "") + "Enfermedades cardiovasculares (transtorno cardiaco, ataque cardiaco, insuficiencia coronaria, oclusión coronaria, arterioesclerosis, convulsiones)" : "");
    this.historiaClinica.padeceEnfermedades += (this.padeceEnfermedades4 ? (this.historiaClinica.padeceEnfermedades.length > 0 ? "," : "") + "Asma" : "");
    this.historiaClinica.padeceEnfermedades += (this.padeceEnfermedades5 ? (this.historiaClinica.padeceEnfermedades.length > 0 ? "," : "") + "Desmayos pasajeros o prolongados" : "");
    this.historiaClinica.padeceEnfermedades += (this.padeceEnfermedades6 ? (this.historiaClinica.padeceEnfermedades.length > 0 ? "," : "") + "Diabetes" : "");
    this.historiaClinica.padeceEnfermedades += (this.padeceEnfermedades7 ? (this.historiaClinica.padeceEnfermedades.length > 0 ? "," : "") + "Artritis" : "");
    this.historiaClinica.padeceEnfermedades += (this.padeceEnfermedades8 ? (this.historiaClinica.padeceEnfermedades.length > 0 ? "," : "") + "Ulcera" : "");
    this.historiaClinica.padeceEnfermedades += (this.padeceEnfermedades9 ? (this.historiaClinica.padeceEnfermedades.length > 0 ? "," : "") + "Hepatitis" : "");
    this.historiaClinica.padeceEnfermedades += (this.padeceEnfermedades10 ? (this.historiaClinica.padeceEnfermedades.length > 0 ? "," : "") + "Transtornos Renales" : "");
    this.historiaClinica.padeceEnfermedades += (this.padeceEnfermedades11 ? (this.historiaClinica.padeceEnfermedades.length > 0 ? "," : "") + "Tubercolosis" : "");
    this.historiaClinica.padeceEnfermedades += (this.padeceEnfermedades12 ? (this.historiaClinica.padeceEnfermedades.length > 0 ? "," : "") + "V.I.H SIDA" : "");
    this.historiaClinica.padeceEnfermedades += (this.padeceEnfermedades13 ? (this.historiaClinica.padeceEnfermedades.length > 0 ? "," : "") + "Alteraciones Psicológicas" : "");

    this.historiaClinica.haSidoHospitalizado = this.inputhaSidoHospitalizado == "Si";

    this.historiaClinica.tratamientoMedico = this.inputtratamientoMedico == "Si";
    this.historiaClinica.tomandoMedicamento = this.inputtomandoMedicamento == "Si";
    this.historiaClinica.alergico = this.inputalergico == "Si";
    this.historiaClinica.hemorragiasTratEspecial = this.inputhemorragiasTratEspecial== "Si";

    this.historiaClinica.complAnesteciaLocal = this.inputcomplAnesteciaLocal == "Si";
    this.historiaClinica.sangraExcesivamente = this.inputsangraExcesivamente == "Si";
    this.historiaClinica.probPresionArterial = this.inputprobPresionArterial == "Si";
    this.historiaClinica.recibidoTransfusionSanguinea = this.inputrecibidoTransfusionSanguinea == "Si";

    this.historiaClinica.embarazada = this.inputembarazada == "Si";
    this.historiaClinica.tomandoPastillasAnticonceptivas = this.inputTomandoPastillasAnticonceptivas == "Si";
    this.historiaClinica.utilizaHiloDental = this.inpututilizaHiloDental == "Si";
    this.historiaClinica.accesorioExtraHigiene = this.inputaccesorioExtraHigiene == "Si";

    this.historiaClinica.tratamientoDental = this.inputtratamientoDental == "Si";
    this.historiaClinica.limitacionAbrirBoca = this.inputlimitacionAbrirBoca == "Si";
    this.historiaClinica.fuma = this.inputfuma == "Si";
    this.historiaClinica.muerdeUnas = this.inputmuerdeUnas == "Si";

    this.historiaClinica.aprietaDientes = this.inputaprietaDientes == "Si";
    this.historiaClinica.respiraPorLaBoca = this.inputrespiraPorLaBoca == "Si";
    this.historiaClinica.sangraEncias = this.inputsangraEncias == "Si";
    this.historiaClinica.muerdeUnas = this.inputmuerdeUnas == "Si";


    this.historiaClinicaService
      .crearHistoriaClinica(this.historiaClinica)
      .then(() => {
        this.cerrar('creado');
      })
      .catch(reason => this.utilService.manejarError(reason))
      .then(() => this.cargando = false);
  }

  descargarCita() {
  }

  obtenerHistoriaClinica() {
    this.cargando = true;
    this.historiaClinicaService
      .obtenerHistoriaClinicaDePaciente(this.paciente.idPaciente)
      .then(hc => {
        // this.nuevaNotaCita.idCita = this.citaSolicitud.idCita;
        if (hc) this.historiaClinica = hc;
        console.log(this.historiaClinica)

        if (this.historiaClinica.haSidoHospitalizado === true) this.inputhaSidoHospitalizado = "Si";
        else if (this.historiaClinica.haSidoHospitalizado === false) this.inputhaSidoHospitalizado = "No";

        if (this.historiaClinica.tratamientoMedico === true) this.inputtratamientoMedico = "Si";
        else if (this.historiaClinica.tratamientoMedico === false) this.inputtratamientoMedico = "No";

        if (this.historiaClinica.tomandoMedicamento === true) this.inputtomandoMedicamento = "Si";
        else if (this.historiaClinica.tomandoMedicamento === false) this.inputtomandoMedicamento = "No";

        if (this.historiaClinica.alergico === true) this.inputalergico = "Si";
        else if (this.historiaClinica.alergico === false) this.inputalergico = "No";


        if (this.historiaClinica.hemorragiasTratEspecial === true) this.inputhemorragiasTratEspecial = "Si";
        else if (this.historiaClinica.hemorragiasTratEspecial === false) this.inputhemorragiasTratEspecial = "No";

        if (this.historiaClinica.complAnesteciaLocal === true) this.inputcomplAnesteciaLocal = "Si";
        else if (this.historiaClinica.complAnesteciaLocal === false) this.inputcomplAnesteciaLocal = "No";

        if (this.historiaClinica.sangraExcesivamente === true) this.inputsangraExcesivamente = "Si";
        else if (this.historiaClinica.sangraExcesivamente === false) this.inputsangraExcesivamente = "No";

        if (this.historiaClinica.probPresionArterial === true) this.inputprobPresionArterial = "Si";
        else if (this.historiaClinica.probPresionArterial === false) this.inputprobPresionArterial= "No";
        
        if (this.historiaClinica.recibidoTransfusionSanguinea === true) this.inputrecibidoTransfusionSanguinea = "Si";
        else if (this.historiaClinica.recibidoTransfusionSanguinea === false) this.inputrecibidoTransfusionSanguinea = "No";

        if (this.historiaClinica.embarazada === true) this.inputembarazada = "Si";
        else if (this.historiaClinica.embarazada === false) this.inputembarazada = "No";

        if (this.historiaClinica.tomandoPastillasAnticonceptivas === true) this.inputTomandoPastillasAnticonceptivas = "Si";
        else if (this.historiaClinica.tomandoPastillasAnticonceptivas === false) this.inputTomandoPastillasAnticonceptivas = "No";

        if (this.historiaClinica.utilizaHiloDental === true) this.inpututilizaHiloDental = "Si";
        else if (this.historiaClinica.utilizaHiloDental === false) this.inpututilizaHiloDental = "No";
	
        if (this.historiaClinica.accesorioExtraHigiene === true) this.inputaccesorioExtraHigiene = "Si";
        else if (this.historiaClinica.accesorioExtraHigiene === false) this.inputaccesorioExtraHigiene = "No";

        if (this.historiaClinica.tratamientoDental === true) this.inputtratamientoDental = "Si";
        else if (this.historiaClinica.tratamientoDental === false) this.inputtratamientoDental = "No";

        if (this.historiaClinica.limitacionAbrirBoca === true) this.inputlimitacionAbrirBoca = "Si";
        else if (this.historiaClinica.limitacionAbrirBoca === false) this.inputlimitacionAbrirBoca = "No";

        if (this.historiaClinica.fuma === true) this.inputfuma= "Si";
        else if (this.historiaClinica.fuma === false) this.inputfuma = "No";

        if (this.historiaClinica.muerdeUnas === true) this.inputmuerdeUnas = "Si";
        else if (this.historiaClinica.muerdeUnas === false) this.inputmuerdeUnas = "No";

        if (this.historiaClinica.aprietaDientes === true) this.inputaprietaDientes = "Si";
        else if (this.historiaClinica.aprietaDientes === false) this.inputaprietaDientes = "No";

        if (this.historiaClinica.aprietaDientes === true) this.inputaprietaDientes = "Si";
        else if (this.historiaClinica.aprietaDientes === false) this.inputaprietaDientes = "No";

        if (this.historiaClinica.respiraPorLaBoca === true) this.inputrespiraPorLaBoca = "Si";
        else if (this.historiaClinica.respiraPorLaBoca === false) this.inputrespiraPorLaBoca= "No";
	



        if (this.historiaClinica.padeceEnfermedades) {
          this.padeceEnfermedades1 = this.historiaClinica.padeceEnfermedades.includes("Fiebre reumatica");
          this.padeceEnfermedades2 = this.historiaClinica.padeceEnfermedades.includes("Lesiones cardiacas congenitas");
          this.padeceEnfermedades3 = this.historiaClinica.padeceEnfermedades.includes("Enfermedades cardiovasculares (transtorno cardiaco, ataque cardiaco, insuficiencia coronaria, oclusión coronaria, arterioesclerosis, convulsiones)");
          this.padeceEnfermedades4 = this.historiaClinica.padeceEnfermedades.includes("Asma");
          this.padeceEnfermedades5 = this.historiaClinica.padeceEnfermedades.includes("Desmayos pasajeros o prolongados");
          this.padeceEnfermedades6 = this.historiaClinica.padeceEnfermedades.includes("Diabetes");
          this.padeceEnfermedades7 = this.historiaClinica.padeceEnfermedades.includes("Artritis");
          this.padeceEnfermedades8 = this.historiaClinica.padeceEnfermedades.includes("Ulcera");
          this.padeceEnfermedades9 = this.historiaClinica.padeceEnfermedades.includes("Hepatitis");
          this.padeceEnfermedades10 = this.historiaClinica.padeceEnfermedades.includes("Transtornos Renales");
          this.padeceEnfermedades11 = this.historiaClinica.padeceEnfermedades.includes("Tubercolosis");
          this.padeceEnfermedades12 = this.historiaClinica.padeceEnfermedades.includes("V.I.H SIDA");
          this.padeceEnfermedades13 = this.historiaClinica.padeceEnfermedades.includes("Alteraciones Psicológicas");
        }
      })
      .catch(reason => this.utilService.manejarError(reason))
      .then(() => this.cargando = false);
  }

}
