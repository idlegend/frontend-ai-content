import PromptInput from "../components/PromptInput";
import { useEffect, useState } from "react";
import { getPlans } from "../api/subscription";
import PlanCard from "../components/PlanCard";

const DashboardPage = () => {
  const [plans, setPlans] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const data = await getPlans();
      setPlans(data);
    })();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">AI Content Generator</h1>
      <PromptInput />
      <h2 className="text-xl mt-6 mb-2">Subscription Plans</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan.name} price={`$${plan.price}/month`} onSelect={() => alert("Subscribe")} />
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
