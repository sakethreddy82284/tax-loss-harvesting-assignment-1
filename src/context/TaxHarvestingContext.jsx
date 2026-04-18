import React, { createContext, useState, useEffect, useMemo } from 'react';
import { fetchHoldings, fetchCapitalGains } from '../api/mockApi';

// eslint-disable-next-line react-refresh/only-export-components
export const TaxHarvestingContext = createContext();



export const TaxHarvestingProvider = ({ children }) => {
  const [holdings, setHoldings] = useState([]);
  const [capitalGains, setCapitalGains] = useState(null);
  const [selectedAssetIds, setSelectedAssetIds] = useState(new Set());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [holdingsRes, gainsRes] = await Promise.all([
          fetchHoldings(),
          fetchCapitalGains()
        ]);
        setHoldings(holdingsRes);
        setCapitalGains(gainsRes.capitalGains);
        
        // Initial selected assets: Maybe none, or one for testing? 
        // The assignment doesn't specify, I will start with none selected.
        setSelectedAssetIds(new Set());
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const toggleAssetSelection = (id) => {
    setSelectedAssetIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const toggleAllAssets = (selectAll) => {
    if (selectAll) {
      setSelectedAssetIds(new Set(holdings.map(h => h.id)));
    } else {
      setSelectedAssetIds(new Set());
    }
  };

  // Calculate pre and post harvesting data
  const { preHarvestingData, postHarvestingData } = useMemo(() => {
    if (!capitalGains) return { preHarvestingData: null, postHarvestingData: null };

    // Pre-Harvesting Data
    const preStcg = { ...capitalGains.stcg };
    const preLtcg = { ...capitalGains.ltcg };
    
    const preStcgNet = preStcg.profits - preStcg.losses;
    const preLtcgNet = preLtcg.profits - preLtcg.losses;
    const preRealised = preStcgNet + preLtcgNet;

    const preData = {
      stcg: { ...preStcg, net: preStcgNet },
      ltcg: { ...preLtcg, net: preLtcgNet },
      realised: preRealised
    };

    // Post-Harvesting Data
    const postStcg = { ...preStcg };
    const postLtcg = { ...preLtcg };

    holdings.forEach(asset => {
      if (selectedAssetIds.has(asset.id)) {
        // Apply STCG Gain/Loss
        if (asset.stcg.gain > 0) {
          postStcg.profits += asset.stcg.gain;
        } else if (asset.stcg.gain < 0) {
          postStcg.losses += Math.abs(asset.stcg.gain);
        }

        // Apply LTCG Gain/Loss
        if (asset.ltcg.gain > 0) {
          postLtcg.profits += asset.ltcg.gain;
        } else if (asset.ltcg.gain < 0) {
          postLtcg.losses += Math.abs(asset.ltcg.gain);
        }
      }
    });

    const postStcgNet = postStcg.profits - postStcg.losses;
    const postLtcgNet = postLtcg.profits - postLtcg.losses;
    const postRealised = postStcgNet + postLtcgNet;

    const postData = {
      stcg: { ...postStcg, net: postStcgNet },
      ltcg: { ...postLtcg, net: postLtcgNet },
      realised: postRealised
    };

    return { preHarvestingData: preData, postHarvestingData: postData };
  }, [holdings, capitalGains, selectedAssetIds]);
  

  return (
    <TaxHarvestingContext.Provider value={{
      holdings,
      isLoading,
      selectedAssetIds,
      toggleAssetSelection,
      toggleAllAssets,
      preHarvestingData,
      postHarvestingData
    }}>
      {children}
    </TaxHarvestingContext.Provider>
  );
};