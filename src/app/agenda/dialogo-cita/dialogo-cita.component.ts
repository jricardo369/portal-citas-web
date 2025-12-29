import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CitasService } from 'src/app/services/citas.service';
import { PacientesService } from 'src/app/services/pacientes.service';
import { UtilService } from 'src/app/services/util.service';
import { Paciente } from 'src/model/paciente';
import { Cita } from './../../../model/cita';

@Component({
  selector: 'app-dialogo-cita',
  templateUrl: './dialogo-cita.component.html',
  styleUrls: ['./dialogo-cita.component.css']
})
export class DialogoCitaComponent implements OnInit {

	sociedad;
	faltaNombrePct: boolean = false;
	cargando: boolean = false;
	creando: boolean = false;
	titulo: string = '';
	cita: Cita = new Cita();
	pacientes: Paciente[] = [];	
	paciente: Paciente = new Paciente();
	mostrarCraerNvoPct: boolean = false;

	arrTime: string[] = [
		'12:00',
		'12:30',
		'1:00',
		'1:30',
		'2:00',
		'2:30',
		'3:00',
		'3:30',
		'4:00',
		'4:30',
		'5:00',
		'5:30',
		'6:00',
		'6:30',
		'7:00',
		'7:30',
		'8:00',
		'8:30',
		'9:00',
		'9:30',
		'10:00',
		'10:30',
		'11:00',
		'11:30'
	  ];

	constructor(
		private citasService: CitasService,
		private pacientesService: PacientesService,
		public utilService: UtilService,
		private dialog: MatDialog,
		public dialogRef: MatDialogRef<DialogoCitaComponent>,
		@Inject(MAT_DIALOG_DATA) public data: any) {
			if (data.idCita) {
				this.titulo = "Cita"
				this.creando = false;
				this.cita.idCita = data.idCita;
			} else {
				this.titulo = "Crear Cita";
				this.creando = true;
			}

			let user = JSON.parse(localStorage.getItem('objUsuario'));
			this.sociedad = user.sociedad.sociedad
			console.log("Sociedad usuario", this.sociedad);

			

			this.obtenerPacientes();
		}

	ngOnInit(): void {
	}

	refrescar() {
		this.cargando = true;
        this.citasService
            .obtenerCitaPorId(this.cita.idCita)
            .then(cita => {
				this.cita = cita;

				this.cita.fecha = this.cita.fecha.split(' ')[0];

				console.log(this.pacientes);
				if (this.cita.paciente && this.cita.paciente.idPaciente) this.cita.paciente = this.pacientes.find(e => e.idPaciente == this.cita.paciente.idPaciente);
				console.log(this.cita);
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false)
	}

	obtenerPacientes() {
        this.cargando = true;
        this.pacientesService
            .obtenerPacientes(this.sociedad)
            .then(pacientes => {
				this.pacientes = pacientes;
				if (!this.creando) this.refrescar();
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false);
    }

	crear() {
        this.cargando = true;
        this.citasService
            .insertarCita(this.cita)
            .then(cita => {
				this.cerrar('creado');
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false);
    }

	editar() {
		this.cargando = true;
        this.citasService
            .editarCita(this.cita)
            .then(usuario => {
				this.cerrar('editado');
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false);
	}

	eliminar() {
		this.cargando = true;
        this.citasService
            .eliminarCita(this.cita.idCita)
            .then(usuario => {
				this.cerrar('editado');
            })
            .catch(reason => this.utilService.manejarError(reason))
            .then(() => this.cargando = false);
	}

	cerrar(accion: string = "") { this.dialogRef.close(accion); }

	crearPacienteNv(){
		let usuario: Paciente = JSON.parse(localStorage.getItem('objUsuario'))
		if(!this.paciente.nombre){this.faltaNombrePct = true}
		else{

			console.log(usuario.sociedad);
			this.cargando =  true;
			this.faltaNombrePct = false;

			
			this.paciente.sociedad = usuario.sociedad;
			this.paciente.estatus = "1";
			this.paciente.ciudad ="";
			this.paciente.correoElectronico ="";
			this.paciente.direccion ="";
			this.paciente.edad = 0;
			this.paciente.telefono = "";
			this.paciente.ocupacion = "";
			

			this.pacientesService
			.insertarPaciente(this.paciente)
			.then(paciente => {
				this.pacientesService
				.obtenerPacientes(this.sociedad)
				.then(response =>{
					this.pacientes = response;
				})
				.catch(error => this.utilService.manejarError(error));
				this.mostrarCraerNvoPct = false;
				
			})
			.catch(error => this.utilService.manejarError(error))
			.then(() => this.cargando = false)


		}
	}

}
