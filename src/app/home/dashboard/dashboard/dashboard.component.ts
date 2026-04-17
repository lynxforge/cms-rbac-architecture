// dashboard.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

  comments = [
    {
      name: 'Benn Beckman',
      avatar: 'https://i.pravatar.cc/32?img=1',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless..',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Pending'
    },
    {
      name: 'Benn Beckman',
      avatar: 'https://i.pravatar.cc/32?img=2',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless..',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Pending'
    },
    {
      name: 'Benn Beckman',
      avatar: 'https://i.pravatar.cc/32?img=3',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless..',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Pending'
    },
    {
      name: 'Benn Beckman',
      avatar: 'https://i.pravatar.cc/32?img=4',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless..',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Approved'
    },
    {
      name: 'Benn Beckman',
      avatar: 'https://i.pravatar.cc/32?img=5',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless..',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Approved'
    }
  ];

  entries = [
    { id: '1234', form: 'Contact Us', name: 'Benn Beckman', date: '2024/10/15 at 10:24 am' },
    { id: '4567', form: 'Contact Us', name: 'Benn Beckman', date: '2024/10/15 at 10:24 am' },
    { id: '5678', form: 'Contact Us', name: 'Benn Beckman', date: '2024/10/15 at 10:24 am' },
    { id: '1234', form: 'Apply Job',  name: 'Benn Beckman', date: '2024/10/15 at 10:24 am' },
    { id: '4567', form: 'Apply Job',  name: 'Benn Beckman', date: '2024/10/15 at 10:24 am' },
  ];

  jobs = [
    { title: 'Digital Marketing Executive', openings: 6, applications: '6+ Applied' },
    { title: 'Digital Marketing Executive', openings: 6, applications: '6+ Applied' },
    { title: 'Digital Marketing Executive', openings: 2, applications: '6+ Applied' },
    { title: 'Digital Marketing Executive', openings: 1, applications: '6+ Applied' },
    { title: 'Digital Marketing Executive', openings: 1, applications: '6+ Applied' },
  ];
}