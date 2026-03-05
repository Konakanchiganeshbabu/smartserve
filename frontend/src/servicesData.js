import { v4 as uuidv4 } from 'uuid';

export const servicesData = [
  // 🏠 Home & Maintenance Services
  {
    id: 'home-maintenance',
    name: 'Home & Maintenance Services',
    image: 'https://res.cloudinary.com/drcu7ebsn/image/upload/v1770917894/Home_Maintenance_Services_iyztua.png',
    types: [
      { id: uuidv4(), name: 'Plumber', icon: 'https://cdn-icons-png.flaticon.com/128/3842/3842469.png' },
      { id: uuidv4(), name: 'Electrician', icon: 'https://cdn-icons-png.flaticon.com/128/3713/3713314.png' },
      { id: uuidv4(), name: 'Carpenter', icon: 'https://cdn-icons-png.flaticon.com/128/360/360484.png' },
      { id: uuidv4(), name: 'Painter', icon: 'https://cdn-icons-png.flaticon.com/128/1995/1995467.png' },
      { id: uuidv4(), name: 'AC Repair & Installation', icon: 'https://cdn-icons-png.flaticon.com/128/9936/9936571.png' },
      { id: uuidv4(), name: 'Water Purifier Repair', icon: 'https://cdn-icons-png.flaticon.com/128/16431/16431228.png' },
      { id: uuidv4(), name: 'Geyser Repair', icon: 'https://cdn-icons-png.flaticon.com/128/16434/16434682.png' },
      { id: uuidv4(), name: 'Pest Control', icon: 'https://cdn-icons-png.flaticon.com/128/8897/8897978.png' },
      { id: uuidv4(), name: 'CCTV Installation', icon: 'https://cdn-icons-png.flaticon.com/128/9924/9924679.png' },
      { id: uuidv4(), name: 'Inverter / UPS Repair', icon: 'https://cdn-icons-png.flaticon.com/128/15914/15914008.png' },
      { id: uuidv4(), name: 'Interior Designer', icon: 'https://cdn-icons-png.flaticon.com/128/17134/17134338.png' },
      { id: uuidv4(), name: 'Modular Kitchen Installer', icon: 'https://cdn-icons-png.flaticon.com/128/2459/2459009.png' }
    ]
  },

  // 🧹 Cleaning Services
  {
    id: 'cleaning-services',
    name: 'Cleaning Services',
    image: 'https://res.cloudinary.com/drcu7ebsn/image/upload/v1770918142/Cleaning_Services_aniyfd.png',
    types: [
      { id: uuidv4(), name: 'House Cleaning', icon: 'https://cdn-icons-png.flaticon.com/128/2731/2731285.png' },
      { id: uuidv4(), name: 'Bathroom Cleaning', icon: 'https://cdn-icons-png.flaticon.com/128/10039/10039153.png' },
      { id: uuidv4(), name: 'Kitchen Cleaning', icon: 'https://cdn-icons-png.flaticon.com/128/4506/4506566.png' },
      { id: uuidv4(), name: 'Sofa / Carpet Cleaning', icon: 'https://cdn-icons-png.flaticon.com/128/17037/17037447.png' },
      { id: uuidv4(), name: 'Water Tank Cleaning', icon: 'https://cdn-icons-png.flaticon.com/128/9936/9936555.png' }
    ]
  },

  // 🚗 Vehicle & Roadside Assistance
  {
    id: 'vehicle-roadside',
    name: 'Vehicle & Roadside Assistance',
    image: 'https://res.cloudinary.com/drcu7ebsn/image/upload/v1770918271/Vehicle_Roadside_Assistance_a7xlm4.png',
    types: [
      { id: uuidv4(), name: 'Bike Mechanic', icon: 'https://cdn-icons-png.flaticon.com/128/3389/3389645.png' },
      { id: uuidv4(), name: 'Car Mechanic', icon: 'https://cdn-icons-png.flaticon.com/128/2137/2137961.png' },
      { id: uuidv4(), name: 'Electric Vehicle Technician', icon: 'https://cdn-icons-png.flaticon.com/128/4881/4881071.png' },
      { id: uuidv4(), name: 'Puncture Repair', icon: 'https://cdn-icons-png.flaticon.com/128/9922/9922516.png' },
      { id: uuidv4(), name: 'Towing Service', icon: 'https://cdn-icons-png.flaticon.com/128/13540/13540862.png' },
      { id: uuidv4(), name: 'Battery Jump Start', icon: 'https://cdn-icons-png.flaticon.com/128/10059/10059730.png' },
      { id: uuidv4(), name: 'Petrol / Diesel Delivery', icon: 'https://cdn-icons-png.flaticon.com/128/2933/2933939.png' },
      { id: uuidv4(), name: 'Tyre Replacement', icon: 'https://cdn-icons-png.flaticon.com/128/16868/16868878.png' },
      { id: uuidv4(), name: 'Key Lockout Assistance', icon: 'https://cdn-icons-png.flaticon.com/128/12299/12299257.png' }
    ]
  },

  // 💇 Personal & Lifestyle Services
  {
    id: 'personal-lifestyle',
    name: 'Personal & Lifestyle Services',
    image: 'https://res.cloudinary.com/drcu7ebsn/image/upload/v1770918446/Personal_Lifestyle_Services_nzqkv3.png',
    types: [
      { id: uuidv4(), name: 'Men’s Salon at Home', icon: 'https://cdn-icons-png.flaticon.com/128/10033/10033281.png' },
      { id: uuidv4(), name: 'Women’s Salon at Home', icon: 'https://cdn-icons-png.flaticon.com/128/3125/3125002.png' },
      { id: uuidv4(), name: 'Makeup Artist', icon: 'https://cdn-icons-png.flaticon.com/128/15654/15654277.png' },
      { id: uuidv4(), name: 'Hairstylist', icon: 'https://cdn-icons-png.flaticon.com/128/3938/3938661.png' },
      { id: uuidv4(), name: 'Massage Therapist', icon: 'https://cdn-icons-png.flaticon.com/128/8298/8298554.png' },
      { id: uuidv4(), name: 'Spa Services', icon: 'https://cdn-icons-png.flaticon.com/128/17876/17876641.png' }
    ]
  },

  // 📸 Event & Professional Services
  {
    id: 'event-professional',
    name: 'Event & Professional Services',
    image: 'https://res.cloudinary.com/drcu7ebsn/image/upload/v1770918613/Event_Professional_Services_land9q.png',
    types: [
      { id: uuidv4(), name: 'Photographer', icon: 'https://cdn-icons-png.flaticon.com/128/10770/10770967.png' },
      { id: uuidv4(), name: 'Videographer', icon: 'https://cdn-icons-png.flaticon.com/128/11059/11059953.png' },
      { id: uuidv4(), name: 'Event Decorator', icon: 'https://cdn-icons-png.flaticon.com/128/13633/13633040.png' },
      { id: uuidv4(), name: 'DJ Services', icon: 'https://cdn-icons-png.flaticon.com/128/431/431248.png' },
      { id: uuidv4(), name: 'Caterers', icon: 'https://cdn-icons-png.flaticon.com/128/13911/13911032.png' },
      { id: uuidv4(), name: 'Tent House Services', icon: 'https://cdn-icons-png.flaticon.com/128/15850/15850357.png' }
    ]
  },

  // 👶 Care & Support Services
  {
    id: 'care-support',
    name: 'Care & Support Services',
    image: 'https://res.cloudinary.com/drcu7ebsn/image/upload/v1770918746/Care_Support_Services_bycklz.png',
    types: [
      { id: uuidv4(), name: 'Babysitter', icon: 'https://cdn-icons-png.flaticon.com/128/10491/10491612.png' },
      { id: uuidv4(), name: 'Elderly Care', icon: 'https://cdn-icons-png.flaticon.com/128/10767/10767066.png' },
      { id: uuidv4(), name: 'Patient Caretaker', icon: 'https://cdn-icons-png.flaticon.com/128/4561/4561020.png' },
      { id: uuidv4(), name: 'Home Nurse', icon: 'https://cdn-icons-png.flaticon.com/128/5255/5255850.png' },
      { id: uuidv4(), name: 'Physiotherapist', icon: 'https://cdn-icons-png.flaticon.com/128/2422/2422128.png' }
    ]
  },

  // 💻 Technical & Digital Services
  {
    id: 'technical-digital',
    name: 'Technical & Digital Services',
    image: 'https://res.cloudinary.com/drcu7ebsn/image/upload/v1770918956/Technical_Digital_Services_plcuhm.png',
    types: [
      { id: uuidv4(), name: 'Laptop Repair', icon: 'https://cdn-icons-png.flaticon.com/128/7928/7928596.png' },
      { id: uuidv4(), name: 'Mobile Repair', icon: 'https://cdn-icons-png.flaticon.com/128/7213/7213534.png' },
      { id: uuidv4(), name: 'Wi-Fi / Router Setup', icon: 'https://cdn-icons-png.flaticon.com/128/8599/8599814.png' },
      { id: uuidv4(), name: 'Smart TV Installation', icon: 'https://cdn-icons-png.flaticon.com/128/11838/11838061.png' },
      { id: uuidv4(), name: 'Software Technician', icon: 'https://cdn-icons-png.flaticon.com/128/4191/4191141.png' }
    ]
  },

  // 📦 Other On-Demand Services
  {
    id: 'other-services',
    name: 'Other On-Demand Services',
    image: 'https://res.cloudinary.com/drcu7ebsn/image/upload/v1770919155/Other_On-Demand_Services_bunv11.png',
    types: [
      { id: uuidv4(), name: 'Packers & Movers', icon: 'https://cdn-icons-png.flaticon.com/128/14140/14140187.png' },
      { id: uuidv4(), name: 'Scrap Pickup', icon: 'https://cdn-icons-png.flaticon.com/128/6593/6593767.png' },
      { id: uuidv4(), name: 'Laundry Services', icon: 'https://cdn-icons-png.flaticon.com/128/3043/3043371.png' },
      { id: uuidv4(), name: 'Tailor at Home', icon: 'https://cdn-icons-png.flaticon.com/128/478/478354.png' },
      { id: uuidv4(), name: 'RO Water Delivery', icon: 'https://cdn-icons-png.flaticon.com/128/16399/16399601.png' },
      { id: uuidv4(), name: 'Gas Cylinder Delivery', icon: 'https://cdn-icons-png.flaticon.com/128/9747/9747063.png' }
    ]
  }
];


// ⭐ Top Categories (Homepage quick access)
export const topCategories = [
  servicesData[0].types[0], // Plumber
  servicesData[0].types[1], // Electrician
  servicesData[0].types[3], // Painter
  servicesData[0].types[4], // AC Repair & Installation
  servicesData[0].types[8], // CCTV Installation

  servicesData[1].types[0], // House Cleaning

  servicesData[2].types[0], // Bike Mechanic
  servicesData[2].types[1], // Car Mechanic
  servicesData[2].types[6], // Petrol / Diesel Delivery

  servicesData[3].types[2], // Makeup Artist

  servicesData[4].types[0], // Photographer
  servicesData[4].types[1], // Videographer
  servicesData[4].types[2], // Event Decorator

  servicesData[5].types[3], // Home Nurse

  servicesData[6].types[2], // Wi-Fi / Router Setup
  servicesData[6].types[3], // Smart TV Installation

  servicesData[7].types[2], // Laundry Services
];
