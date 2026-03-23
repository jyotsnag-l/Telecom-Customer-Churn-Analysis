// Dashboard Application JavaScript

class TelecomDashboard {
    constructor() {
        this.currentTab = 'survival';
        this.customerData = [];
        this.retentionStrategies = [];
        this.heatmapData = [];
        
        // Initialize the dashboard
        this.init();
        this.loadData();
    }

    init() {
        // Set up event listeners
        this.setupTabNavigation();
        this.setupInteractiveControls();
        this.setupScenarioPlanning();
        this.setupFilterControls();
        this.setupExportFunctionality();
        
        // Initialize with dark theme
        document.documentElement.setAttribute('data-color-scheme', 'dark');
        
        // Ensure initial tab is shown
        setTimeout(() => this.showTab('survival'), 100);
    }

    setupTabNavigation() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const targetTab = e.target.getAttribute('data-tab');
                if (!targetTab) return;
                
                this.showTab(targetTab);
            });
        });
    }

    showTab(targetTab) {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');
        
        // Remove active class from all tabs and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to target tab and corresponding content
        const targetButton = document.querySelector(`[data-tab="${targetTab}"]`);
        const targetContent = document.getElementById(targetTab);
        
        if (targetButton && targetContent) {
            targetButton.classList.add('active');
            targetContent.classList.add('active');
            this.currentTab = targetTab;
            
            // Trigger any tab-specific initialization
            this.onTabChange(targetTab);
        }
    }

    setupInteractiveControls() {
        // Wait for DOM to be ready
        setTimeout(() => {
            // Journey Simulation Controls
            const tenureSlider = document.getElementById('tenureSlider');
            const chargesSlider = document.getElementById('chargesSlider');
            const contractType = document.getElementById('contractType');

            if (tenureSlider) {
                tenureSlider.addEventListener('input', (e) => {
                    const tenureValue = document.getElementById('tenureValue');
                    if (tenureValue) {
                        tenureValue.textContent = e.target.value;
                    }
                    this.updateChurnPrediction();
                });
            }

            if (chargesSlider) {
                chargesSlider.addEventListener('input', (e) => {
                    const chargesValue = document.getElementById('chargesValue');
                    if (chargesValue) {
                        chargesValue.textContent = `$${e.target.value}`;
                    }
                    this.updateChurnPrediction();
                });
            }

            if (contractType) {
                contractType.addEventListener('change', () => {
                    this.updateChurnPrediction();
                });
            }

            // Contract Filter
            const contractFilter = document.getElementById('contractFilter');
            if (contractFilter) {
                contractFilter.addEventListener('change', (e) => {
                    this.filterSurvivalData(e.target.value);
                });
            }
        }, 200);
    }

    setupScenarioPlanning() {
        setTimeout(() => {
            const churnReduction = document.getElementById('churnReduction');
            const contractDiscount = document.getElementById('contractDiscount');
            const loyaltyBudget = document.getElementById('loyaltyBudget');

            if (churnReduction) {
                churnReduction.addEventListener('input', (e) => {
                    const churnReductionValue = document.getElementById('churnReductionValue');
                    if (churnReductionValue) {
                        churnReductionValue.textContent = `${e.target.value}%`;
                    }
                    this.updateScenarioResults();
                });
            }

            if (contractDiscount) {
                contractDiscount.addEventListener('input', (e) => {
                    const contractDiscountValue = document.getElementById('contractDiscountValue');
                    if (contractDiscountValue) {
                        contractDiscountValue.textContent = `${e.target.value}%`;
                    }
                    this.updateScenarioResults();
                });
            }

            if (loyaltyBudget) {
                loyaltyBudget.addEventListener('input', (e) => {
                    const value = parseInt(e.target.value);
                    const loyaltyBudgetValue = document.getElementById('loyaltyBudgetValue');
                    if (loyaltyBudgetValue) {
                        loyaltyBudgetValue.textContent = `$${value.toLocaleString()}`;
                    }
                    this.updateScenarioResults();
                });
            }
        }, 300);
    }

    setupFilterControls() {
        setTimeout(() => {
            const filterButtons = document.querySelectorAll('.filter-btn');
            
            filterButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    // Remove active class from all filter buttons
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    
                    // Add active class to clicked button
                    e.target.classList.add('active');
                    
                    // Apply filter
                    const filterType = e.target.getAttribute('data-filter');
                    if (filterType) {
                        this.applyHeatmapFilter(filterType);
                    }
                });
            });
        }, 400);
    }

    setupExportFunctionality() {
        // Make export functions globally available
        window.exportAnalysis = () => this.exportAnalysis();
        window.exportActionPlan = () => this.exportActionPlan();
        
        // Also set up click handlers directly on buttons if they exist
        setTimeout(() => {
            const exportAnalysisBtn = document.querySelector('button[onclick="exportAnalysis()"]');
            const exportActionPlanBtn = document.querySelector('button[onclick="exportActionPlan()"]');
            
            if (exportAnalysisBtn) {
                exportAnalysisBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.exportAnalysis();
                });
            }
            
            if (exportActionPlanBtn) {
                exportActionPlanBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.exportActionPlan();
                });
            }
        }, 500);
    }

    async loadData() {
        try {
            // Simulate loading customer data
            this.customerData = this.generateSampleData();
            this.heatmapData = this.generateHeatmapData();
            this.retentionStrategies = this.generateRetentionStrategies();
            
            // Update initial metrics
            this.updateMetrics();
            
            // Set up initial values after a short delay
            setTimeout(() => {
                this.updateChurnPrediction();
                this.updateScenarioResults();
            }, 1000);
            
        } catch (error) {
            console.error('Error loading data:', error);
        }
    }

    generateSampleData() {
        // Generate sample telecom customer data
        const customers = [];
        const contractTypes = ['monthly', 'yearly', 'twoyear'];
        const internetServices = ['DSL', 'Fiber optic', 'No'];
        
        for (let i = 0; i < 1500; i++) {
            customers.push({
                id: i + 1,
                tenure: Math.floor(Math.random() * 72) + 1,
                monthlyCharges: Math.floor(Math.random() * 100) + 20,
                totalCharges: Math.floor(Math.random() * 8000) + 100,
                contractType: contractTypes[Math.floor(Math.random() * contractTypes.length)],
                internetService: internetServices[Math.floor(Math.random() * internetServices.length)],
                churn: Math.random() < 0.268 // 26.8% churn rate
            });
        }
        
        return customers;
    }

    generateHeatmapData() {
        return [
            { contract: 'Month-to-month', internet: 'Fiber optic', churnRate: 47.4, customers: 156 },
            { contract: 'Month-to-month', internet: 'DSL', churnRate: 41.2, customers: 203 },
            { contract: 'Month-to-month', internet: 'No', churnRate: 35.8, customers: 89 },
            { contract: 'One year', internet: 'Fiber optic', churnRate: 28.6, customers: 89 },
            { contract: 'One year', internet: 'DSL', churnRate: 24.3, customers: 142 },
            { contract: 'One year', internet: 'No', churnRate: 18.9, customers: 67 },
            { contract: 'Two year', internet: 'Fiber optic', churnRate: 15.2, customers: 198 },
            { contract: 'Two year', internet: 'DSL', churnRate: 12.8, customers: 234 },
            { contract: 'Two year', internet: 'No', churnRate: 8.4, customers: 145 }
        ];
    }

    generateRetentionStrategies() {
        return [
            {
                segment: 'High-Value Churners',
                priority: 'high',
                churnRate: 45.2,
                cost: 145,
                retention: 65,
                roi: 280,
                actions: [
                    'Offer 15% discount for annual contract upgrade',
                    'Provide premium customer service priority',
                    'Bundle additional services at reduced rates',
                    'Assign dedicated account manager'
                ]
            },
            {
                segment: 'Price-Sensitive Users',
                priority: 'medium',
                churnRate: 31.8,
                cost: 65,
                retention: 45,
                roi: 156,
                actions: [
                    'Introduce basic service tier at lower price',
                    'Offer loyalty rewards for long-term customers',
                    'Provide usage-based billing options',
                    'Create referral incentives'
                ]
            }
        ];
    }

    updateMetrics() {
        const totalCustomers = this.customerData.length;
        const churnedCustomers = this.customerData.filter(c => c.churn).length;
        const churnRate = (churnedCustomers / totalCustomers * 100).toFixed(1);
        const avgMonthlyCharges = this.customerData.reduce((sum, c) => sum + c.monthlyCharges, 0) / totalCustomers;
        const monthlyLoss = churnedCustomers * avgMonthlyCharges;
        const annualRisk = monthlyLoss * 12;

        const totalCustomersEl = document.getElementById('totalCustomers');
        const churnRateEl = document.getElementById('churnRate');
        const monthlyLossEl = document.getElementById('monthlyLoss');
        const annualRiskEl = document.getElementById('annualRisk');

        if (totalCustomersEl) totalCustomersEl.textContent = totalCustomers.toLocaleString();
        if (churnRateEl) churnRateEl.textContent = `${churnRate}%`;
        if (monthlyLossEl) monthlyLossEl.textContent = `$${Math.floor(monthlyLoss).toLocaleString()}`;
        if (annualRiskEl) annualRiskEl.textContent = `$${Math.floor(annualRisk).toLocaleString()}`;
    }

    updateChurnPrediction() {
        const tenureSlider = document.getElementById('tenureSlider');
        const chargesSlider = document.getElementById('chargesSlider');
        const contractType = document.getElementById('contractType');
        
        if (!tenureSlider || !chargesSlider || !contractType) return;

        const tenure = parseInt(tenureSlider.value || 12);
        const charges = parseInt(chargesSlider.value || 65);
        const contract = contractType.value || 'monthly';

        // Simple churn prediction model
        let baseProb = 0.35;
        
        // Adjust for tenure (longer tenure = lower churn)
        baseProb -= (tenure / 72) * 0.25;
        
        // Adjust for charges (higher charges = higher churn, but not linearly)
        if (charges > 80) {
            baseProb += 0.15;
        } else if (charges < 40) {
            baseProb += 0.10;
        }
        
        // Adjust for contract type
        switch (contract) {
            case 'twoyear':
                baseProb *= 0.3;
                break;
            case 'yearly':
                baseProb *= 0.6;
                break;
            case 'monthly':
                baseProb *= 1.2;
                break;
        }

        // Ensure probability is between 0 and 1
        baseProb = Math.max(0, Math.min(1, baseProb));

        const probability = (baseProb * 100).toFixed(1);
        const churnProbabilityEl = document.getElementById('churnProbability');
        if (churnProbabilityEl) {
            churnProbabilityEl.textContent = `${probability}%`;
        }

        // Update risk level
        const riskLevelEl = document.getElementById('riskLevel');
        if (riskLevelEl) {
            if (baseProb > 0.4) {
                riskLevelEl.textContent = 'High Risk';
                riskLevelEl.style.background = 'var(--color-red-400)';
            } else if (baseProb > 0.25) {
                riskLevelEl.textContent = 'Medium Risk';
                riskLevelEl.style.background = 'var(--color-orange-400)';
            } else {
                riskLevelEl.textContent = 'Low Risk';
                riskLevelEl.style.background = 'var(--color-teal-300)';
            }
        }
    }

    updateScenarioResults() {
        const churnReductionSlider = document.getElementById('churnReduction');
        const contractDiscountSlider = document.getElementById('contractDiscount');
        const loyaltyBudgetSlider = document.getElementById('loyaltyBudget');
        
        if (!churnReductionSlider || !contractDiscountSlider || !loyaltyBudgetSlider) return;

        const churnReduction = parseInt(churnReductionSlider.value || 10);
        const contractDiscount = parseInt(contractDiscountSlider.value || 5);
        const loyaltyBudget = parseInt(loyaltyBudgetSlider.value || 15000);

        // Calculate based on current metrics
        const currentAnnualLoss = 1073160; // From initial calculation
        const annualSavings = currentAnnualLoss * (churnReduction / 100);
        
        // Calculate investment cost (discount costs + loyalty budget)
        const avgCustomers = 1500;
        const discountCost = (avgCustomers * 0.3 * 65 * 12 * (contractDiscount / 100)); // 30% eligible for discount
        const totalInvestment = discountCost + loyaltyBudget;
        
        const netSavings = annualSavings - totalInvestment;
        const roi = (netSavings / totalInvestment * 100);

        const annualSavingsEl = document.getElementById('annualSavings');
        const investmentCostEl = document.getElementById('investmentCost');
        const netROIEl = document.getElementById('netROI');

        if (annualSavingsEl) annualSavingsEl.textContent = `$${Math.floor(annualSavings).toLocaleString()}`;
        if (investmentCostEl) investmentCostEl.textContent = `$${Math.floor(totalInvestment).toLocaleString()}`;
        if (netROIEl) netROIEl.textContent = `${Math.floor(roi).toLocaleString()}%`;
    }

    filterSurvivalData(filterValue) {
        // In a real app, this would filter and update the survival chart
        console.log(`Filtering survival data by: ${filterValue}`);
        
        // Add visual feedback
        const chartContainer = document.querySelector('#survival .chart-wrapper');
        if (chartContainer) {
            chartContainer.classList.add('loading');
            setTimeout(() => {
                chartContainer.classList.remove('loading');
            }, 500);
        }
    }

    applyHeatmapFilter(filterType) {
        console.log(`Applying heatmap filter: ${filterType}`);
        
        // Add visual feedback
        const chartContainer = document.querySelector('#heatmap .chart-wrapper');
        if (chartContainer) {
            chartContainer.classList.add('loading');
            setTimeout(() => {
                chartContainer.classList.remove('loading');
            }, 500);
        }

        // Update risk insights based on filter
        this.updateRiskInsights(filterType);
    }

    updateRiskInsights(filterType) {
        const riskItems = document.querySelectorAll('.risk-item');
        
        riskItems.forEach(item => {
            switch (filterType) {
                case 'high':
                    item.style.display = item.classList.contains('danger') || item.classList.contains('high') ? 'block' : 'none';
                    break;
                case 'monthly':
                    // Show items related to monthly contracts
                    const hasMonthly = item.textContent.includes('Month-to-month');
                    item.style.display = hasMonthly ? 'block' : 'none';
                    break;
                case 'fiber':
                    // Show items related to fiber
                    const hasFiber = item.textContent.includes('Fiber');
                    item.style.display = hasFiber ? 'block' : 'none';
                    break;
                default:
                    item.style.display = 'block';
            }
        });
    }

    onTabChange(tabName) {
        // Add any tab-specific logic here
        switch (tabName) {
            case 'survival':
                this.initializeSurvivalAnalysis();
                break;
            case 'segments':
                this.initializeSegmentation();
                break;
            case 'features':
                this.initializeFeatureAnalysis();
                break;
            case 'revenue':
                this.initializeRevenueAnalysis();
                break;
            case 'heatmap':
                this.initializeHeatmap();
                break;
            case 'strategies':
                this.initializeStrategies();
                break;
        }
    }

    initializeSurvivalAnalysis() {
        console.log('Initializing survival analysis');
    }

    initializeSegmentation() {
        console.log('Initializing customer segmentation');
    }

    initializeFeatureAnalysis() {
        console.log('Initializing feature analysis');
        // Ensure sliders work when this tab is active
        setTimeout(() => this.setupInteractiveControls(), 100);
    }

    initializeRevenueAnalysis() {
        console.log('Initializing revenue analysis');
        // Ensure scenario controls work when this tab is active
        setTimeout(() => {
            this.setupScenarioPlanning();
            this.updateScenarioResults();
        }, 100);
    }

    initializeHeatmap() {
        console.log('Initializing risk heatmap');
        setTimeout(() => this.setupFilterControls(), 100);
    }

    initializeStrategies() {
        console.log('Initializing retention strategies');
        setTimeout(() => this.setupExportFunctionality(), 100);
    }

    exportAnalysis() {
        // Generate comprehensive analysis report
        const analysisData = {
            timestamp: new Date().toISOString(),
            metrics: {
                totalCustomers: document.getElementById('totalCustomers')?.textContent || 'N/A',
                churnRate: document.getElementById('churnRate')?.textContent || 'N/A',
                monthlyLoss: document.getElementById('monthlyLoss')?.textContent || 'N/A',
                annualRisk: document.getElementById('annualRisk')?.textContent || 'N/A'
            },
            scenarios: {
                churnReduction: document.getElementById('churnReductionValue')?.textContent || 'N/A',
                contractDiscount: document.getElementById('contractDiscountValue')?.textContent || 'N/A',
                loyaltyBudget: document.getElementById('loyaltyBudgetValue')?.textContent || 'N/A',
                annualSavings: document.getElementById('annualSavings')?.textContent || 'N/A',
                investmentCost: document.getElementById('investmentCost')?.textContent || 'N/A',
                netROI: document.getElementById('netROI')?.textContent || 'N/A'
            },
            highRiskSegments: this.heatmapData.filter(item => item.churnRate > 40),
            recommendations: this.retentionStrategies
        };

        // Create CSV content
        let csvContent = "Telecom Churn Analysis Report\n\n";
        csvContent += "Key Metrics:\n";
        csvContent += `Total Customers,${analysisData.metrics.totalCustomers}\n`;
        csvContent += `Churn Rate,${analysisData.metrics.churnRate}\n`;
        csvContent += `Monthly Revenue Loss,${analysisData.metrics.monthlyLoss}\n`;
        csvContent += `Annual Revenue at Risk,${analysisData.metrics.annualRisk}\n\n`;
        
        csvContent += "High-Risk Segments:\n";
        csvContent += "Contract Type,Internet Service,Churn Rate,Customer Count\n";
        analysisData.highRiskSegments.forEach(segment => {
            csvContent += `${segment.contract},${segment.internet},${segment.churnRate}%,${segment.customers}\n`;
        });

        // Download the file
        this.downloadCSV(csvContent, 'telecom_churn_analysis.csv');
        
        // Show success message
        this.showNotification('Analysis exported successfully!', 'success');
    }

    exportActionPlan() {
        // Generate action plan document
        let planContent = "TELECOM CUSTOMER RETENTION ACTION PLAN\n";
        planContent += "=====================================\n\n";
        
        planContent += "IMMEDIATE ACTIONS (Week 1-2):\n";
        planContent += "- Identify and contact all critical risk customers (Month-to-month Fiber)\n";
        planContent += "- Deploy emergency retention offers\n";
        planContent += "- Set up dedicated response team\n\n";
        
        planContent += "HIGH-VALUE FOCUS (Week 3-4):\n";
        planContent += "- Launch targeted campaigns for Cluster 1 customers\n";
        planContent += "- Implement personalized contract upgrade offers\n";
        planContent += "- Assign account managers to top-tier customers\n\n";
        
        planContent += "SYSTEMATIC ROLLOUT (Month 2):\n";
        planContent += "- Implement price-sensitive customer strategies\n";
        planContent += "- Deploy general prevention measures\n";
        planContent += "- Launch loyalty program\n\n";
        
        planContent += "SUCCESS METRICS:\n";
        planContent += `- Target churn reduction: ${document.getElementById('churnReductionValue')?.textContent || 'N/A'}\n`;
        planContent += `- Expected annual savings: ${document.getElementById('annualSavings')?.textContent || 'N/A'}\n`;
        planContent += `- Projected ROI: ${document.getElementById('netROI')?.textContent || 'N/A'}\n`;

        // Download the file
        this.downloadText(planContent, 'retention_action_plan.txt');
        
        // Show success message
        this.showNotification('Action plan exported successfully!', 'success');
    }

    downloadCSV(content, filename) {
        const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', filename);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    }

    downloadText(content, filename) {
        const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', filename);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1000;
            padding: 16px 24px;
            border-radius: 8px;
            color: #0a0a0a;
            font-weight: 500;
            opacity: 0;
            transform: translateY(-10px);
            transition: all 0.3s ease;
        `;
        
        // Set background color based on type
        switch (type) {
            case 'success':
                notification.style.background = 'var(--color-teal-300)';
                break;
            case 'error':
                notification.style.background = 'var(--color-red-400)';
                break;
            default:
                notification.style.background = 'var(--color-orange-400)';
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateY(0)';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Utility method to format numbers
    formatNumber(num) {
        return new Intl.NumberFormat('en-US').format(num);
    }

    // Utility method to format currency
    formatCurrency(num) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(num);
    }
}

// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new TelecomDashboard();
});

// Add smooth scrolling for better UX
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.altKey) {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const currentActiveIndex = Array.from(tabButtons).findIndex(btn => btn.classList.contains('active'));
        
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            const nextIndex = (currentActiveIndex + 1) % tabButtons.length;
            tabButtons[nextIndex].click();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            const prevIndex = (currentActiveIndex - 1 + tabButtons.length) % tabButtons.length;
            tabButtons[prevIndex].click();
        }
    }
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.metric-card, .strategy-card, .cluster-card, .risk-item');
    elementsToAnimate.forEach(el => observer.observe(el));
});