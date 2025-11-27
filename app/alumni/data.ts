export interface Alumni {
  id: string
  name: string
  companyName: string
  session: string
  workplace: string
  image: string
  designation?: string
}

// Alumni data using images from public/images directory (sorted by session in ascending order)
export const alumniData: Alumni[] = [
  // 2015-19
  {
    id: '6',
    name: 'Neha Kumari',
    companyName: 'CRIS',
    session: '2015-19',
    workplace: 'Delhi, India',
    designation: 'Project Manager',
    image: '/images/cris.png'
  },
  {
    id: '7',
    name: 'Sipti Shikha Roy',
    companyName: 'Infosys',
    session: '2015-19',
    workplace: 'Nottingham, UK',
    designation: 'Consultant',
    image: '/images/infosys.png'
  },
  // 2016-20
  {
    id: '2',
    name: 'Neha Kumari',
    companyName: 'Amazon',
    session: '2016-20',
    workplace: 'Bangalore, India',
    designation: 'Product Manager',
    image: '/images/amazon.png'
  },
  {
    id: '9',
    name: 'Nidhi Jha',
    companyName: 'Mahindra',
    session: '2016-20',
    workplace: 'Chennai, India',
    designation: 'Database Administrator',
    image: '/images/mahindra.png'
  },
  // 2017-21
  {
    id: '8',
    name: 'Vijay Lakshmi',
    companyName: 'LTI Mindtree',
    session: '2017-21',
    workplace: 'Bangalore, India',
    designation: 'Cloud Architect',
    image: '/images/ltimindtree.png'
  },
  // 2018-22
  {
    id: '3',
    name: 'Naincy Jha',
    companyName: 'Standard Chartered',
    session: '2018-22',
    workplace: 'Noida, India',
    designation: 'Business Analyst',
    image: '/images/bank.png'
  },
  {
    id: '4',
    name: 'Aprajita',
    companyName: 'Capgemini',
    session: '2018-22',
    workplace: 'Gurgaon, India',
    designation: 'Technical Lead',
    image: '/images/capgemini.png'
  },
  {
    id: '10',
    name: 'Nisha Kumari Barsha',
    companyName: 'NVIDIA',
    session: '2018-22',
    workplace: 'Bangalore, India',
    designation: 'Business Analyst',
    image: '/images/nvidia.png'
  },
  // 2019-23
  {
    id: '12',
    name: 'Neha Kumari',
    companyName: 'Wipro',
    session: '2019-23',
    workplace: 'Pune, India',
    designation: 'UI/UX Designer',
    image: '/images/wipro.png'
  },
  // 2020-24
  {
    id: '1',
    name: 'Shweta',
    companyName: 'Accenture',
    session: '2020-24',
    workplace: 'Kolkata, India',
    designation: 'Software Engineer',
    image: '/images/accenture.png'
  },
  {
    id: '5',
    name: 'Bhavya Mishra',
    companyName: 'Cognizant',
    session: '2020-24',
    workplace: 'Kolkata, India',
    designation: 'Senior Developer',
    image: '/images/cognizant.png'
  },
  {
    id: '11',
    name: 'Sanchita Kumari',
    companyName: 'TCS',
    session: '2020-24',
    workplace: 'Kolkata, India',
    designation: 'DevOps Engineer',
    image: '/images/tcs.png'
  }
]

