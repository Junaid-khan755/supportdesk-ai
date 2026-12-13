interface StatCardProps {
  title: string;
  value: number;
}

function StatCard({ title, value }: StatCardProps) {
  return (
    <div className="stat-card">
      <p className="stat-title">{title}</p>
      <p className="stat-value">{value}</p>
    </div>
  );
}

export default StatCard;

























// interface statCardProps{
//   title: string;
//   value: number;
// };

// function StatCard({title, value}: statCardProps){
//   return (
//     <div>
//       <p>{title}</p>
//       <p>{value}</p>
//     </div>
//   )
// }

// export default StatCard;