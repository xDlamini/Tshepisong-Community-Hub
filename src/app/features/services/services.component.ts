import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  standalone: true,
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css'],
})
export class ServicesComponent {
  readonly callCentre = {
    number: '0860 562 874',
    tel: '0860562874',
    website: 'https://www.joburg.org.za',
    facebook: 'https://www.facebook.com/CityofJoburg',
    x: 'https://x.com/CityofJoburgZA',
  };

  readonly categories = [
    { id: 'municipal', icon: '🏛️', name: 'Municipal services' },
    { id: 'facilities', icon: '🏢', name: 'Community facilities' },
    { id: 'complaints', icon: '📢', name: 'Complaints & assistance' },
    { id: 'safety', icon: '🛡️', name: 'Public safety' },
  ];

  readonly departments = [
    {
      name: 'Johannesburg Roads Agency (JRA)',
      icon: '🛣️',
      description:
        'Responsible for municipal roads and related infrastructure, including potholes, road signs, traffic signals and road markings.',
      option: '5',
      website: 'https://www.jra.org.za',
      email: 'hotline@jra.org.za',
      extra: 'JRA Find and Fix mobile app',
    },
    {
      name: 'Pikitup',
      icon: '♻️',
      description:
        'Provides waste-management services, including household refuse collection and waste removal.',
      option: '4',
      website: 'https://www.pikitup.co.za',
      email: 'info@pikitup.co.za',
    },
    {
      name: 'Johannesburg Water',
      icon: '💧',
      description:
        'Handles municipal water and sanitation services, including water-supply problems, leaks and sewer-related issues.',
      option: '3',
    },
    {
      name: 'City Parks and Zoo',
      icon: '🌳',
      description:
        'Looks after public parks, open spaces, recreational areas, trees and the Johannesburg Zoo.',
      option: '0',
      website: 'https://www.jhbcityparks.com',
    },
    {
      name: 'City Power',
      icon: '⚡',
      description:
        'Responsible for electricity distribution and electricity-related faults and service interruptions in its service areas.',
      option: '2',
    },
  ];

  readonly complaintContacts = [
    {
      name: 'City of Johannesburg Call Centre',
      description:
        'Contact the City for municipal enquiries, service requests and complaints.',
      phone: '0860 562 874',
      tel: '0860562874',
    },
    {
      name: 'City of Johannesburg Ombudsman',
      description:
        'An independent channel for residents who want to raise concerns about municipal administration or unresolved complaints.',
      phone: '010 288 2800',
      tel: '0102882800',
    },
  ];

  readonly publicSafety = {
    name: 'City of Johannesburg Public Safety',
    description:
      'Provides municipal public-safety services and supports safer communities.',
    x: 'https://x.com/CoJPublicSafety',
    handle: '@CoJPublicSafety',
  };

  readonly hallHire = {
    dailyFee: 'R882',
    paymentNote:
      'Contact the relevant municipal office or facility to confirm the current fee, booking procedure and official payment details before making payment.',
  };
}