import { useEffect, useState } from "react";
import axios from "../api/content";

const SubscriptionPage = () => {
  const [plans, setPlans] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const res = await axios.get("/subscriptions");
      setPlans(res.data);
    })();
  }, []);

  const subscribe = async (planId: string) => {
    const res = await axios.post(`/subscriptions/checkout`, { planId });
    window.location.href = res.data.url;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      {plans.map((plan) => (
        <div key={plan.id} className="border p-4 rounded shadow">
          <h2 className="text-lg font-bold">{plan.name}</h2>
          <p>${plan.price}/month</p>
          <button
            className="mt-2 px-4 py-2 bg-green-600 text-white rounded"
            onClick={() => subscribe(plan.id)}
          >
            Subscribe
          </button>
        </div>
      ))}
    </div>
  );
};

export default SubscriptionPage;
