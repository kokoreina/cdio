import { useState } from "react";

export const useDashboard = () => {
  const [stats] = useState([
    { title: "Users", value: 1200 },
    { title: "Orders", value: 320 },
    { title: "Revenue", value: "$12,400" },
    { title: "Growth", value: "+18%" }
  ]);

  const [analytics] = useState([
    { label: "Jan", value: 40 },
    { label: "Feb", value: 55 },
    { label: "Mar", value: 75 },
    { label: "Apr", value: 60 }
  ]);

  return { stats, analytics };
};
