import React from 'react';
import Navbar from './components/Navbar';
import DisclaimerAccordion from './components/DisclaimerAccordion';
import HarvestingSummary from './components/HarvestingSummary';
import HoldingsTable from './components/HoldingsTable';
import { TaxHarvestingProvider } from './context/TaxHarvestingContext';
import './Home.css';
import Header from './components/Header';

export default function TaxHarvesting() {
  return (
    <TaxHarvestingProvider>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Header/>
          
          
          <DisclaimerAccordion />
          
          <HarvestingSummary />
          
          <HoldingsTable />
        </main>
      </div>
    </TaxHarvestingProvider>
  );
}