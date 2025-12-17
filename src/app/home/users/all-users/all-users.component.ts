import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
selector: 'app-all-users',
standalone: true,
imports: [CommonModule],
templateUrl: './all-users.component.html',
styleUrls: ['./all-users.component.scss']
})
export class AllUsersComponent {
tabs = [
{ label: 'All Users', count: 34 },
{ label: 'Administrator', count: 21 },
{ label: 'Author', count: 34 },
{ label: 'Contributor', count: 3 },
{ label: 'Subscriber', count: 21 }
];


activeTab = 'All Users';



}
