// restaurant-owner/Performance.jsx
// How the restaurant is doing: totals for the week, a bar chart of orders per day,
// best-selling dishes, and recent customer reviews. Uses sample data for now.
import { ClipboardList, Star, TrendingUp, Wallet } from "lucide-react";
import OwnerPageHeader from "./OwnerPageHeader";
import { sampleReviews, sampleTopDishes, sampleWeek, taka } from "./sampleData";

// ---------- Part 1: numbers worked out from the sample data ----------
const totalOrders = sampleWeek.reduce((sum, d) => sum + d.orders, 0);
const totalRevenue = sampleWeek.reduce((sum, d) => sum + d.revenue, 0);
const averageOrder = Math.round(totalRevenue / totalOrders);
const averageRating = (sampleReviews.reduce((sum, r) => sum + r.rating, 0) / sampleReviews.length).toFixed(1);

const busiestDay = Math.max(...sampleWeek.map((d) => d.orders));
const topDishes = [...sampleTopDishes].sort((a, b) => b.sold - a.sold);
const mostSold = topDishes[0].sold;

const stars = (rating) => "★".repeat(rating) + "☆".repeat(5 - rating);

// ---------- Part 2: the page ----------
export default function Performance() {
  const stats = [
    { label: "Orders this week", value: totalOrders, icon: ClipboardList },
    { label: "Sales this week", value: taka(totalRevenue), icon: Wallet },
    { label: "Average order", value: taka(averageOrder), icon: TrendingUp },
    { label: "Rating", value: `${averageRating} / 5`, icon: Star },
  ];

  return (
    <div className="op-page">
      <div className="op-container">
        <OwnerPageHeader eyebrow="Analytics" title="Restaurant performance" description="Your orders, sales and reviews from the last 7 days." />

        <div className="op-stats">
          {stats.map(({ label, value, icon: Icon }) => (
            <div className="op-card op-stat" key={label}>
              <Icon size={20} aria-hidden="true" />
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>

        <div className="op-two-col">
          {/* Bar chart: each bar's height = that day's orders compared to the busiest day */}
          <section className="op-card op-panel" aria-labelledby="chart-title">
            <h2 id="chart-title">Orders per day</h2>
            <div className="op-bars">
              {sampleWeek.map((d) => (
                <div className="op-bar-col" key={d.day} title={`${d.day}: ${d.orders} orders, ${taka(d.revenue)}`}>
                  <b>{d.orders}</b>
                  <div className="op-bar" style={{ height: `${(d.orders / busiestDay) * 100}%` }} />
                  <small>{d.day}</small>
                </div>
              ))}
            </div>
          </section>

          <section className="op-card op-panel" aria-labelledby="top-title">
            <h2 id="top-title">Best sellers</h2>
            <ol className="op-rank">
              {topDishes.map((dish) => (
                <li key={dish.name}>
                  <div className="op-rank-row"><span>{dish.name}</span><strong>{dish.sold} sold</strong></div>
                  <div className="op-rank-track"><div className="op-rank-fill" style={{ width: `${(dish.sold / mostSold) * 100}%` }} /></div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="op-card op-panel" aria-labelledby="reviews-title">
          <h2 id="reviews-title">Recent reviews</h2>
          <div className="op-reviews">
            {sampleReviews.map((review) => (
              <article className="op-review" key={review._id}>
                <div className="op-review-top">
                  <strong>{review.customer}</strong>
                  <span className="op-stars" aria-label={`${review.rating} out of 5 stars`}>{stars(review.rating)}</span>
                </div>
                <p>{review.text}</p>
                <small className="op-review-date">{review.daysAgo === 1 ? "Yesterday" : `${review.daysAgo} days ago`}</small>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
