import React, { useContext } from 'react';
import { TaxHarvestingContext } from '../context/TaxHarvestingContext';
import './HarvestingSummary.css';

export default function HarvestingSummary() {
  const { preHarvestingData, postHarvestingData, isLoading } = useContext(TaxHarvestingContext);

  if (isLoading || !preHarvestingData || !postHarvestingData) {
    return <div className="harvesting-summary-container loading">Loading summary...</div>;
  }

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  const isPositive = (val) => val >= 0;
  console.log(isPositive)
  const savings = preHarvestingData.realised - postHarvestingData.realised;
  const displaySavings = savings > 0;

  return (
    <div className="harvesting-summary-container">
      {/* Pre Harvesting Card */}
      <div className="summary-card pre-harvesting">
        <h3 className="card-title">Pre Harvesting</h3>
        
        <div className="card-table">
          <div className="table-header">
            <span></span>
            <span className="col-title">Short-term</span>
            <span className="col-title">Long-term</span>
          </div>
          
          <div className="table-row">
            <span className="row-label">Profits</span>
            <span className="val">{formatCurrency(preHarvestingData.stcg.profits)}</span>
            <span className="val">{formatCurrency(preHarvestingData.ltcg.profits)}</span>
          </div>
          
          <div className="table-row">
            <span className="row-label">Losses</span>
            <span className="val"> {formatCurrency(preHarvestingData.stcg.losses).replace('-', '')}</span>
            <span className="val"> {formatCurrency(preHarvestingData.ltcg.losses).replace('-', '')}</span>
          </div>
          
          <div className="table-row">
            <span className="row-label">Net Capital Gains</span>
            <span className="val">{formatCurrency(preHarvestingData.stcg.net)}</span>
            <span className="val">{formatCurrency(preHarvestingData.ltcg.net)}</span>
          </div>
        </div>

        <div className="card-footer">
          <span className="footer-label">Realised Capital Gains:</span>
          <span className="footer-value">{formatCurrency(preHarvestingData.realised)}</span>
        </div>
      </div>

      {/* After Harvesting Card */}
      <div className="summary-card after-harvesting">
        <h3 className="card-title">After Harvesting</h3>
        
        <div className="card-table">
          <div className="table-header">
            <span></span>
            <span className="col-title">Short-term</span>
            <span className="col-title">Long-term</span>
          </div>
          
          <div className="table-row">
            <span className="row-label">Profits</span>
            <span className="val">{formatCurrency(postHarvestingData.stcg.profits)}</span>
            <span className="val">{formatCurrency(postHarvestingData.ltcg.profits)}</span>
          </div>
          
          <div className="table-row">
            <span className="row-label">Losses</span>
            <span className="val">- {formatCurrency(postHarvestingData.stcg.losses).replace('-', '')}</span>
            <span className="val">- {formatCurrency(postHarvestingData.ltcg.losses).replace('-', '')}</span>
          </div>
          
          <div className="table-row">
            <span className="row-label">Net Capital Gains</span>
            <span className="val">{formatCurrency(postHarvestingData.stcg.net)}</span>
            <span className="val">{formatCurrency(postHarvestingData.ltcg.net)}</span>
          </div>
        </div>

        <div className="card-footer after-footer">
          <span className="footer-label">Effective Capital Gains:</span>
          <span className="footer-value">{formatCurrency(postHarvestingData.realised)}</span>
        </div>
        
        {displaySavings && (
          <div className="save-upto">
            🎉 You are going to save upto <strong>{formatCurrency(savings * 0.3)}</strong>
          </div>
        )}
      </div>
    </div>
  );
}