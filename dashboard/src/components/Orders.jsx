import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";

const Orders = () => {
  const [orders, setorders] = useState([]);

  useEffect(() => {
    axios.get("https://zerodha-fvpr.onrender.com/Orders").then((res) => {
      setorders(res.data);
      console.log(Array.isArray(res.data));
      console.log(orders);
    });
  }, [orders]);

  return (
    <>
      <h3 className="title">Orders ({orders.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>cost</th>
              <th>Mode</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((stock) => {
              return (
                <tr key={stock._id}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td className={stock.mode === "BUY" ? "profit" : "loss"}>
                    <b>{stock.mode}</b>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </>
  );
};

export default Orders;
