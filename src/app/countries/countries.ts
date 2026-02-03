import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { CountryService, Country } from '../services/country.service';

@Component({
  selector: 'app-countries',
  imports: [CommonModule, FormsModule,ButtonModule],
    standalone: true,
  templateUrl: './countries.html',
  styleUrl: './countries.scss'
})
export class Countries implements OnInit {
    goToCountry() {
    this.route.navigate(['/country']);
  }

  goToClients() {
    this.route.navigate(['/clients']);
  }

  countries: Country[] = [];
  newCountryName = '';
  private route = inject(Router);

  showModal = false;
  selectedCountry: Country | null = null;
  modalCountryName = '';

   constructor(private countryService: CountryService) {}

  ngOnInit(): void {
    this.loadCountries();
  }

  loadCountries() {
    this.countryService.getCountries().subscribe(res => {
      this.countries = res.data;
    });
  }

  createCountry() {
    if (!this.newCountryName.trim()) return;

    this.countryService.createCountry({ name: this.newCountryName })
      .subscribe(() => {
        this.newCountryName = '';
        this.loadCountries();
      });
  }

  // Abrir modal
  openEditModal(country: Country) {
    this.selectedCountry = country;
    this.modalCountryName = country.name;
    this.showModal = true;
  }

  // Guardar cambios
  updateCountry() {
    if (!this.selectedCountry) return;

    this.countryService.updateCountry(this.selectedCountry.id, {
      name: this.modalCountryName
    }).subscribe(() => {
      this.closeModal();
      this.loadCountries();
    });
  }

  // Cerrar modal
  closeModal() {
    this.showModal = false;
    this.selectedCountry = null;
    this.modalCountryName = '';
  }

  deleteCountry(id: number) {
    if (!confirm('¿Eliminar país?')) return;

    this.countryService.deleteCountry(id)
      .subscribe(() => this.loadCountries());
  }
}
