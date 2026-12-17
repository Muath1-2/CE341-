// Formula-specific recomputation for the 2026-12-17 lecture extensions.
export function recomputeExtension(c){
 switch(c.kind){
  case 'waterBudget':return c.inputs.reduce((s,x)=>s+x,0)-c.outputs.reduce((s,x)=>s+x,0);
  case 'lakeGroundwater':return c.Qout-c.Qin+c.E-c.P+c.delta;
  case 'litresPerDay':return c.m3PerDay*1000;
  case 'volumeRatio':return c.numerator/c.denominator;
  case 'velocitySampleDepth':return c.depth*c.fraction;
  case 'momentumBeta':{const A=c.areas.reduce((s,x)=>s+x,0),Q=c.areas.reduce((s,a,i)=>s+a*c.velocities[i],0),momentum=c.areas.reduce((s,a,i)=>s+a*c.velocities[i]**2,0);return momentum*A/Q**2;}
  case 'netMomentumForce':return (c.rho*c.Q*c.V2-c.rho*c.Q*c.V1)/1000;
  case 'maximumUnitDischarge':{const yc=c.E/1.5;return yc*Math.sqrt(c.g*yc);}
  case 'alphaEnergy':return c.y+c.alpha*c.Q**2/(2*c.g*c.b**2*c.y**2);
  case 'requiredManningSlope':return (c.Q*c.n/c.A)**2/c.R**(4/3);
  case 'boundaryShear':return c.rho*c.g*c.R*c.S;
  case 'freeTrapezoidSideSlope':return Math.sqrt(1/3);
  case 'gvfFrictionSlope':return (c.n*c.V/c.R**(2/3))**2;
  case 'waterSurfaceSlope':return -(c.depthGradient-c.S0);
  case 'jumpUnitDischarge':return Math.sqrt(c.g*c.y1*c.y2*(c.y1+c.y2)*.5);
  case 'jumpVelocityRatio':return c.y1/c.y2;
  case 'reynolds':return c.rho*c.V*c.L/c.mu;
  case 'forceCoefficient':return c.F/(c.rho*(c.V*c.L)**2);
  case 'piGroups':return c.n-c.rank;
  case 'reynoldsModelVelocity':return c.VM*(c.LM/c.LP)*(c.rhoM/c.rhoP)*(c.muP/c.muM);
  case 'pumpPowerCoefficient':return c.P/(c.rho*c.omega**3*c.D**5);
  case 'pumpFlowCoefficient':return c.Q/c.omega/c.D**3;
  case 'kinematicVelocityRatio':return c.lengthRatio/c.timeRatio;
  case 'rainfallVolume':return c.depthMM*c.areaKM2*1000;
  case 'lakeLevelChange':{const inVolume=c.Qin*c.days*86400+c.Pmm/1000*c.areaM2,outVolume=c.Qout*c.days*86400+c.Emm/1000*c.areaM2;return (inVolume-outVolume)/c.areaM2;}
  case 'gaugeAdequacy':return Math.ceil((c.Cv/c.error)**2);
  case 'massCurveIntensity':return (c.endDepth-c.startDepth)/c.hours;
  case 'weightedRain':{const area=c.areas.reduce((s,x)=>s+x,0);return c.depths.reduce((s,p,i)=>s+p*c.areas[i]/area,0);}
  case 'isohyetalMean':{const area=c.areas.reduce((s,x)=>s+x,0);return c.areas.reduce((s,a,i)=>s+a*(c.bounds[i]+c.bounds[i+1])/(2*area),0);}
  case 'weibullReturnPeriod':return 1/(c.rank/(c.N+1));
  case 'rainRisk':return -100*Math.expm1(c.years*Math.log1p(-1/c.T));
  case 'panEvap':return c.Cp*c.Epan;
  case 'fieldET':return c.P+c.I-c.R-c.deltaS-c.D;
  case 'infiltration':return Math.min(c.i,c.fp);
  case 'rainExcess':return Math.max(0,c.i-c.phi)*c.t;
  case 'phiIndex':{let low=0,high=Math.max(...c.intensities);for(let k=0;k<80;k++){const mid=(low+high)/2,R=c.intensities.reduce((s,i,j)=>s+Math.max(0,i-mid)*c.durations[j],0);if(R>c.runoff)low=mid;else high=mid;}return (low+high)/2;}
  case 'rainExcessVariable':return c.intensities.reduce((s,i,j)=>s+(i>c.phi?(i-c.phi)*c.durations[j]:0),0);
  case 'fullStormW':return (c.P-c.R-c.Ia)/c.t;
  case 'pressureHead':return c.z+c.p/c.rho/c.g;
  case 'porosity':return c.voidVolume/c.bulkVolume;
  case 'specificRetention':return c.porosity-c.yieldFraction;
  case 'storageRelease':return c.S*c.headDecline*c.A;
  case 'confinedStorativity':return c.Ss*c.b;
  case 'darcyQ':return c.K*c.i*c.A;
  case 'darcySeepage':return c.K*c.i/c.p;
  case 'transmissivity':return c.K*c.b;
  case 'unconfinedRadialQ':return (Math.PI*c.K*(c.h2-c.h1)*(c.h2+c.h1))/(Math.log(c.r2)-Math.log(c.r1));
  case 'confinedRadialQ':return 2*Math.PI*c.T*(c.H2-c.H1)/(Math.log(c.r2)-Math.log(c.r1));
  case 'superposedDrawdown':return c.drawdowns.reduce((s,x)=>s+x,0);
  case 'unconfinedObservationK':{const h1=c.initialDepth-c.s1,h2=c.initialDepth-c.s2;return c.Q*(Math.log(c.r2)-Math.log(c.r1))/(Math.PI*(h2-h1)*(h2+h1));}
  case 'confinedObservationHead':{const T=c.KcmPerS*.01*c.b;return c.H2-c.Q/(2*Math.PI*T)*(Math.log(c.r2)-Math.log(c.r1));}
  default:throw Error('Unknown extension formula '+c.kind);
 }
}
