import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface NotificationItem {
  label: string;
  enabled: boolean;
}

interface NotificationSection {
  title: string;
  items: NotificationItem[];
}

@Component({
  selector: 'app-notification-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notification-settings.component.html',
  styleUrl: './notification-settings.component.scss'
})
export class NotificationSettingsComponent {

   notifications: NotificationSection[] = [
    {
      title: 'Order notification',
      items: [
        {
          label: 'Notify when a new order is placed.',
          enabled: true
        },
        {
          label: 'Updates when orders move from "Unfulfilled" to "Fulfilled", "Delivered" or "Returned".',
          enabled: false
        },
        {
          label: "Alert if an order has been delayed or there's a risk of delay.",
          enabled: true
        }
      ]
    },
    {
      title: 'Inventory notifications',
      items: [
        {
          label: 'Alerts for products that have reached or fallen below a specified stock level.',
          enabled: false
        },
        {
          label: 'Notifications when an item goes out of stock to prompt restocking.',
          enabled: true
        },
        {
          label: 'Notifications when out-of-stock items have been restocked.',
          enabled: true
        }
      ]
    },
    {
      title: 'Vendor service notifications',
      items: [
        {
          label: 'Notify when a customer requests to cancel an order.',
          enabled: true
        },
        {
          label: 'Alerts for customer-initiated return or exchange requests.',
          enabled: false
        }
      ]
    },
    {
      title: 'Discount and coupon notifications',
      items: [
        {
          label: 'Alerts for products that have reached or fallen below a specified stock level.',
          enabled: true
        },
        {
          label: 'Notifications when an item goes out of stock to prompt restocking.',
          enabled: false
        }
      ]
    },
    {
      title: 'System and security notifications',
      items: [
        {
          label: 'Alert when user permissions or roles are added, removed, or changed.',
          enabled: false
        },
        {
          label: 'Notify if third-party integration encounter issues or disruptions.',
          enabled: true
        }
      ]
    }
  ];

  onToggle(sectionIndex: number, itemIndex: number) {
    const item = this.notifications[sectionIndex].items[itemIndex];
    item.enabled = !item.enabled;

    console.log(
      `Toggled: ${item.label} → ${item.enabled ? 'Enabled' : 'Disabled'}`
    );
  } 
}
