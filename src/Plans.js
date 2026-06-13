import React, { useEffect, useState } from "react";
import axios from "axios";

function Plans() {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/plans")
      .then((res) => setPlans(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h2>Available Plans</h2>

      {plans.length === 0 ? (
        <p>No Plans Found</p>
      ) : (
        plans.map((plan) => (
          <div key={plan._id}>
            <h3>{plan.planName}</h3>
            <p>Price: ₹{plan.price}</p>
            <p>Duration: {plan.duration}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default Plans;