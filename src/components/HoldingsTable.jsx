import React, { useContext, useState } from 'react';
import { TaxHarvestingContext } from '../context/TaxHarvestingContext';
import './HoldingsTable.css';

export default function HoldingsTable() {
  const { holdings, selectedAssetIds, toggleAssetSelection, toggleAllAssets, isLoading } = useContext(TaxHarvestingContext);

  // ✅ SORT STATE
  const [sortOrder, setSortOrder] = useState("desc");

  if (isLoading) {
    return <div className="loading-state">Loading holdings...</div>;
  }

  // ✅ FORMAT CURRENCY
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(val);
  };

  // ✅ FORMAT CRYPTO
  const formatCrypto = (val) => {
    if (val === 0) return '0';
    if (val < 0.000001) return '0.00';
    if (val < 0.0001) return val.toExponential(2);
    return val.toLocaleString('en-US', { maximumFractionDigits: 6 });
  };

  // ✅ POSITIVE / NEGATIVE
  const isPositive = (val) => val >= 0;

  // ✅ SELECT ALL
  const allSelected = holdings.length > 0 && selectedAssetIds.size === holdings.length;

  // ✅ SORT LOGIC (Short-Term Gain)
  const sortedHoldings = [...holdings].sort((a, b) => {
    return sortOrder === "asc"
      ? a.stcg.gain - b.stcg.gain
      : b.stcg.gain - a.stcg.gain;
  });

  return (
    <div className="holdings-section">
      <h2 className="section-title">Holdings</h2>

      <div className="table-container">
        <table className="holdings-table">
          <thead>
            <tr>
              <th className="checkbox-col">
                <input
                  type="checkbox"
                  className="custom-checkbox"
                  checked={allSelected}
                  onChange={(e) => toggleAllAssets(e.target.checked)}
                />
              </th>

              <th className='tb-headers'>Asset</th>

              <th>
                <div className="th-holdings">
                  <span className='tb-headers'>Holdings</span>
                  <span className="th-sub">Avg Buy Price</span>
                </div>
              </th>

              <th ><span className='tb-headers'>Current Price</span></th>

              {/* ✅ CLICKABLE SORT HEADER */}
              <th
                className="sortable"
                onClick={() =>
                  setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                }
              >
                <span className='tb-headers'>Short-Term Gain</span> <span className='arrow'>{sortOrder === "asc" ? "↑" : "↓"}</span>
              </th>

              <th className='tb-headers'><span className='tb-headers'>Long-Term Gain</span></th>

              <th className="right-align"><span className='tb-headers'>Amount to Sell</span></th>
            </tr>
          </thead>

          <tbody>
            {sortedHoldings.map((row) => {
              const isChecked = selectedAssetIds.has(row.id);

              return (
                <tr key={row.id} className={isChecked ? 'row-selected' : ''}>
                  <td className="checkbox-col">
                    <input
                      type="checkbox"
                      className="custom-checkbox"
                      checked={isChecked}
                      onChange={() => toggleAssetSelection(row.id)}
                    />
                  </td>

                  <td>
                    <div className="asset-cell">
                      <img src={row.logo} alt={row.coin} className="asset-img" />
                      <div className="asset-info">
                        <span className="asset-name">{row.coinName}</span>
                        <span className="asset-symbol">{row.coin}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="cell-col">
                      <span className="primary-val">
                        {formatCrypto(row.totalHolding)} {row.coin}
                      </span>
                      <span className="secondary-val">
                        Avg: ${row.averageBuyPrice.toFixed(2)}
                      </span>
                    </div>
                  </td>

                  <td>
                    <span className="primary-val">
                      {formatCurrency(row.currentPrice)}
                    </span>
                  </td>

                  <td>
                    <div className="cell-col">
                      <span
                        className={`primary-val ${
                          isPositive(row.stcg.gain)
                            ? 'text-green'
                            : 'text-red'
                        }`}
                      >
                        {isPositive(row.stcg.gain) ? '+' : ''}
                        {formatCurrency(row.stcg.gain)}
                      </span>
                      <span className="secondary-val">
                        {formatCrypto(row.stcg.balance)} {row.coin}
                      </span>
                    </div>
                  </td>

                  <td>
                    <div className="cell-col">
                      <span
                        className={`primary-val ${
                          isPositive(row.ltcg.gain)
                            ? 'text-green'
                            : 'text-red'
                        }`}
                      >
                        {isPositive(row.ltcg.gain) ? '+' : ''}
                        {formatCurrency(row.ltcg.gain)}
                      </span>
                      <span className="secondary-val">
                        {formatCrypto(row.ltcg.balance)} {row.coin}
                      </span>
                    </div>
                  </td>

                  <td className="right-align">
                    <span className="amount-sell-val">
                      {isChecked
                        ? `${formatCrypto(row.totalHolding)} ${row.coin}`
                        : '-'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}