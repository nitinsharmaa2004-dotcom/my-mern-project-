import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// Prop ka naam yahan change karke { chartData } karo
const AppointmentChart = ({ chartData }) => {
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Appointments',
      data: chartData, // Yahan ab sahi variable hai
      backgroundColor: 'rgba(99, 102, 241, 0.6)',
      borderRadius: 10
    }]
  };

  const options = { responsive: true, maintainAspectRatio: false };

  return <Bar data={data} options={options} />;
};

export default AppointmentChart;