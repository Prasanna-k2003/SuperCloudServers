using System.Collections.Concurrent;
using System.Text.Json;
using supercloudserver.Models;

namespace supercloudserver.Services;

public class CloudDataService : ICloudDataService
{
    private static readonly ConcurrentBag<GetStartedViewModel> Leads = new();
    private static readonly ConcurrentBag<ServerManagementViewModel> ManagementLeads = new();
    private static readonly ConcurrentBag<ServerMigrationViewModel> MigrationLeads = new();

    private static decimal LoadExchangeRate()
    {
        var path = Path.Combine(AppContext.BaseDirectory, "wwwroot", "data", "currency.json");
        if (!File.Exists(path))
        {
            path = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "data", "currency.json");
        }
        using var doc = JsonDocument.Parse(File.ReadAllText(path));
        return doc.RootElement.GetProperty("rateInrPerUsd").GetDecimal();
    }

    public List<CloudPlan> GetLinuxPlans()
    {
        var rate = LoadExchangeRate();
        return new List<CloudPlan>
        {
            new CloudPlan
            {
                Id = "linux-small-biz",
                Name = "Small Biz",
                Platform = "Linux",
                VCpu = "2 vCPU cores",
                Ram = "2 GB",
                DiskSpace = "20 GB disk",
                DataTransfer = "2 TB / month",
                DedicatedIps = "1 free",
                PriceMonthlyInr = 1500,
                OverrideNormalPriceMonthlyInr = 1875,
                OverridePriceAnnualInr = 15000,
                OverrideNormalAnnualInr = 18750,
                OverridePriceMonthlyUsd = 20,
                OverrideNormalMonthlyUsd = 25,
                OverridePriceAnnualUsd = 200,
                OverrideNormalAnnualUsd = 250,
                ExchangeRateInrPerUsd = rate,
                IsPopular = false,
                Tagline = "Cloud server built on dedicated hardware with automatic failover",
                ControlPanel = "cPanel optional / add-on",
                Databases = "MariaDB, MySQL and PostgreSQL",
                UptimeSla = "99.999% SLA",
                DedicatedHardware = "Dedicated Hardware, Never Shared",
                BackupSchedule = "Automated Backups Every 5 Days",
                SupportLevel = "24x7x365",
                Highlights = new List<string>
                {
                    "1 Gbps port speed",
                    "1 IP address",
                    "AlmaLinux, Rocky Linux and Ubuntu",
                    "PHP, Node.js and Python",
                    "MariaDB, MySQL and PostgreSQL",
                    "Free SSL",
                    "DDoS protection"
                }
            },
            new CloudPlan
            {
                Id = "linux-sme",
                Name = "SME",
                Platform = "Linux",
                VCpu = "2 vCPU cores",
                Ram = "8 GB",
                DiskSpace = "60 GB disk",
                DataTransfer = "4 TB / month",
                DedicatedIps = "1 IP address",
                PriceMonthlyInr = 6000,
                OverrideNormalPriceMonthlyInr = 7500,
                OverridePriceAnnualInr = 60000,
                OverrideNormalAnnualInr = 75000,
                OverridePriceMonthlyUsd = 80,
                OverrideNormalMonthlyUsd = 100,
                OverridePriceAnnualUsd = 800,
                OverrideNormalAnnualUsd = 1000,
                ExchangeRateInrPerUsd = rate,
                IsPopular = true,
                Tagline = "Ideal for growing business websites, busy online stores and digital agencies",
                ControlPanel = "cPanel optional / add-on",
                Databases = "MariaDB, MySQL and PostgreSQL",
                UptimeSla = "99.999% SLA",
                DedicatedHardware = "Dedicated Hardware, Never Shared",
                BackupSchedule = "Automated Backups Every 5 Days",
                SupportLevel = "24x7x365",
                Highlights = new List<string>
                {
                    "1 Gbps port speed",
                    "1 IP address",
                    "AlmaLinux, Rocky Linux and Ubuntu",
                    "PHP, Node.js and Python",
                    "MariaDB, MySQL and PostgreSQL",
                    "Free SSL",
                    "DDoS protection"
                }
            },
            new CloudPlan
            {
                Id = "linux-corporate",
                Name = "Corporate",
                Platform = "Linux",
                VCpu = "4 vCPU cores",
                Ram = "32 GB",
                DiskSpace = "160 GB disk",
                DataTransfer = "5 TB / month",
                DedicatedIps = "1 IP address",
                PriceMonthlyInr = 15000,
                OverrideNormalPriceMonthlyInr = 18750,
                OverridePriceAnnualInr = 150000,
                OverrideNormalAnnualInr = 187500,
                OverridePriceMonthlyUsd = 200,
                OverrideNormalMonthlyUsd = 250,
                OverridePriceAnnualUsd = 2000,
                OverrideNormalAnnualUsd = 2500,
                ExchangeRateInrPerUsd = rate,
                IsPopular = false,
                Tagline = "Unrestricted power for heavy enterprise workloads, corporate sites and high traffic",
                ControlPanel = "cPanel included",
                Databases = "MariaDB, MySQL and PostgreSQL",
                UptimeSla = "99.999% SLA",
                DedicatedHardware = "Dedicated Hardware, Never Shared",
                BackupSchedule = "Automated Backups Every 5 Days",
                SupportLevel = "24x7x365 priority",
                Highlights = new List<string>
                {
                    "1 Gbps port speed",
                    "1 IP address",
                    "AlmaLinux, Rocky Linux and Ubuntu",
                    "PHP, Node.js and Python",
                    "MariaDB, MySQL and PostgreSQL",
                    "Free SSL",
                    "DDoS protection"
                }
            }
        };
    }

    public List<CloudPlan> GetWindowsPlans()
    {
        var rate = LoadExchangeRate();
        return new List<CloudPlan>
        {
            new CloudPlan
            {
                Id = "win-small-biz",
                Name = "Small Biz",
                Platform = "Windows",
                VCpu = "2 vCPU cores",
                Ram = "2 GB",
                DiskSpace = "40 GB disk",
                DataTransfer = "1 TB / month",
                DedicatedIps = "1 IP",
                PriceMonthlyInr = 6000,
                OverrideNormalPriceMonthlyInr = 7500,
                OverridePriceAnnualInr = 60000,
                OverrideNormalAnnualInr = 75000,
                OverridePriceMonthlyUsd = 80,
                OverrideNormalMonthlyUsd = 100,
                OverridePriceAnnualUsd = 800,
                OverrideNormalAnnualUsd = 1000,
                ExchangeRateInrPerUsd = rate,
                IsPopular = false,
                Tagline = "Windows Cloud Server on dedicated hardware with automatic failover",
                ControlPanel = "Full Admin RDP & IIS",
                Databases = "MS SQL & MySQL",
                UptimeSla = "99.999% SLA",
                DedicatedHardware = "Dedicated Hardware, Never Shared",
                BackupSchedule = "Automated Backups Every 5 Days",
                SupportLevel = "24x7x365",
                Highlights = new List<string>
                {
                    "2 vCPU Cores & 2 GB RAM",
                    "40 GB Disk & 1 TB / month Bandwidth",
                    "1 Gbps port speed",
                    "1 IP address",
                    "Windows Server Standard & RDP Access",
                    "ASP.NET Core & .NET 8 Supported",
                    "Automatic Multi-Node Failover",
                    "30-Day Money-Back Guarantee & 24x7x365 Support"
                }
            },
            new CloudPlan
            {
                Id = "win-sme",
                Name = "SME",
                Platform = "Windows",
                VCpu = "2 vCPU cores",
                Ram = "4 GB",
                DiskSpace = "50 GB disk",
                DataTransfer = "1.5 TB / month",
                DedicatedIps = "1 IP",
                PriceMonthlyInr = 8000,
                OverrideNormalPriceMonthlyInr = 10000,
                OverridePriceAnnualInr = 80000,
                OverrideNormalAnnualInr = 100000,
                OverridePriceMonthlyUsd = 107,
                OverrideNormalMonthlyUsd = 133,
                OverridePriceAnnualUsd = 1067,
                OverrideNormalAnnualUsd = 1333,
                ExchangeRateInrPerUsd = rate,
                IsPopular = true,
                Tagline = "Ideal for growing .NET applications, business sites and MS SQL workloads",
                ControlPanel = "Full Admin RDP & IIS",
                Databases = "MS SQL & MySQL",
                UptimeSla = "99.999% SLA",
                DedicatedHardware = "Dedicated Hardware, Never Shared",
                BackupSchedule = "Automated Backups Every 5 Days",
                SupportLevel = "24x7x365",
                Highlights = new List<string>
                {
                    "2 vCPU Cores & 4 GB RAM",
                    "50 GB Disk & 1.5 TB / month Bandwidth",
                    "1 Gbps port speed",
                    "1 IP address",
                    "Windows Server Standard & RDP Access",
                    "ASP.NET Core, .NET 8 & MS SQL Support",
                    "Automatic Multi-Node Failover",
                    "30-Day Money-Back Guarantee & 24x7x365 Support"
                }
            },
            new CloudPlan
            {
                Id = "win-corporate",
                Name = "Corporate",
                Platform = "Windows",
                VCpu = "2 vCPU cores",
                Ram = "6 GB",
                DiskSpace = "60 GB disk",
                DataTransfer = "2 TB / month",
                DedicatedIps = "1 IP",
                PriceMonthlyInr = 11000,
                OverrideNormalPriceMonthlyInr = 13750,
                OverridePriceAnnualInr = 110000,
                OverrideNormalAnnualInr = 137500,
                OverridePriceMonthlyUsd = 147,
                OverrideNormalMonthlyUsd = 183,
                OverridePriceAnnualUsd = 1467,
                OverrideNormalAnnualUsd = 1833,
                ExchangeRateInrPerUsd = rate,
                IsPopular = false,
                Tagline = "High-performance Windows Server capacity for enterprise applications and heavy traffic",
                ControlPanel = "Full Admin RDP & IIS",
                Databases = "MS SQL & MySQL",
                UptimeSla = "99.999% SLA",
                DedicatedHardware = "Dedicated Hardware, Never Shared",
                BackupSchedule = "Automated Backups Every 5 Days",
                SupportLevel = "24x7x365 priority",
                Highlights = new List<string>
                {
                    "2 vCPU Cores & 6 GB RAM",
                    "60 GB Disk & 2 TB / month Bandwidth",
                    "1 Gbps port speed",
                    "1 IP address",
                    "Windows Server Standard & Full Admin RDP",
                    "IIS, ASP.NET Core, .NET 8 & MS SQL Support",
                    "Automatic Multi-Node Failover",
                    "30-Day Money-Back Guarantee & 24x7x365 Priority Support"
                }
            }
        };
    }

    public List<FaqItem> GetFaqs()
    {
        return new List<FaqItem>
        {
            new FaqItem
            {
                Id = "faq-1",
                Category = "General",
                Question = "What is a cloud server?",
                Answer = "A cloud server is a virtual server that runs on a network of connected physical machines instead of a single one. This makes it easier to scale, more resilient to hardware problems and flexible to manage."
            },
            new FaqItem
            {
                Id = "faq-2",
                Category = "General",
                Question = "How is it different from a dedicated server?",
                Answer = "A dedicated server is one whole physical machine reserved for you. A cloud server gets reserved resources pooled from several machines, so it can be resized in minutes and recover better if one machine fails. Dedicated suits steady, heavy workloads; cloud suits projects that need to grow or flex."
            },
            new FaqItem
            {
                Id = "faq-3",
                Category = "General",
                Question = "Can I upgrade my plan later?",
                Answer = "Yes. You can scale your CPU, RAM or storage up at any time from your control panel without needing to migrate or rebuild your server."
            },
            new FaqItem
            {
                Id = "faq-4",
                Category = "General",
                Question = "What happens if a physical server fails?",
                Answer = "Your cloud server automatically restarts on a healthy machine in the pool. Downtime is kept to minutes rather than the hours it might take to repair dedicated hardware."
            },
            new FaqItem
            {
                Id = "faq-5",
                Category = "General",
                Question = "Do I get root or administrator access?",
                Answer = "Yes. You have full root access on Linux or administrator access via Remote Desktop (RDP) on Windows, giving you complete control over your server environment."
            },
            new FaqItem
            {
                Id = "faq-6",
                Category = "Pricing & Billing",
                Question = "Are there any setup fees or hidden charges?",
                Answer = "No. All prices are transparent. Setup is free, and what you see is what you pay. Dedicated IPs and optional add-ons are clearly priced."
            },
            new FaqItem
            {
                Id = "faq-7",
                Category = "Pricing & Billing",
                Question = "How does the 30-day money-back guarantee work?",
                Answer = "If you are not satisfied with your cloud server within the first 30 days of service, you can cancel for a full refund of your hosting fees. No hassle."
            },
            new FaqItem
            {
                Id = "faq-8",
                Category = "Pricing & Billing",
                Question = "Can I pay annually for a discount?",
                Answer = "Yes. Annual billing plans receive a promotional discount compared to standard month-to-month billing."
            },
            new FaqItem
            {
                Id = "faq-9",
                Category = "Support & Migration",
                Question = "How does free website migration work?",
                Answer = "Once you sign up, our technical team will review your current hosting setup, schedule a convenient time, and transfer your files, databases and configurations with minimal downtime."
            },
            new FaqItem
            {
                Id = "faq-10",
                Category = "Support & Migration",
                Question = "What kind of support is included?",
                Answer = "All plans include 24x7x365 support via live chat, support tickets, phone, and our Contact page enquiry form. Our engineers can assist with server issues, network routing and core infrastructure."
            },
            new FaqItem
            {
                Id = "faq-11",
                Category = "Support & Migration",
                Question = "Where are your servers located?",
                Answer = "Our cloud infrastructure is hosted in enterprise Tier-III data centers in India and the USA, providing low-latency connectivity and high reliability."
            }
        };
    }

    public SubmissionResultViewModel SubmitLead(GetStartedViewModel model)
    {
        Leads.Add(model);
        var refNumber = "SCS-" + DateTime.UtcNow.ToString("yyyyMMdd") + "-" + (Leads.Count + 100).ToString();
        return new SubmissionResultViewModel
        {
            Success = true,
            ReferenceNumber = refNumber,
            Message = "Thank you! Your cloud server request has been received. Our infrastructure team will provision your environment and contact you shortly.",
            FullName = model.FullName,
            Email = model.Email,
            Plan = $"{model.Platform} - {model.Plan}",
            SubmittedAt = DateTime.UtcNow
        };
    }

    public SubmissionResultViewModel SubmitServerManagementLead(ServerManagementViewModel model)
    {
        ManagementLeads.Add(model);
        var refNumber = "SCS-MGT-" + DateTime.UtcNow.ToString("yyyyMMdd") + "-" + (ManagementLeads.Count + 100).ToString();
        return new SubmissionResultViewModel
        {
            Success = true,
            ReferenceNumber = refNumber,
            Message = "Thank you! Your server management consultation request has been submitted. Our senior systems engineer will reach out within 1 business hour.",
            FullName = model.FullName,
            Email = model.Email,
            Plan = $"Server Management ({model.SupportLevel} Tier, {model.ServerType})",
            SubmittedAt = DateTime.UtcNow
        };
    }

    public SubmissionResultViewModel SubmitServerMigrationLead(ServerMigrationViewModel model)
    {
        MigrationLeads.Add(model);
        var refNumber = "SCS-MIG-" + DateTime.UtcNow.ToString("yyyyMMdd") + "-" + (MigrationLeads.Count + 100).ToString();
        return new SubmissionResultViewModel
        {
            Success = true,
            ReferenceNumber = refNumber,
            Message = "Thank you! Your server migration audit has been scheduled. Our migration specialist will contact you to review your source server details.",
            FullName = model.FullName,
            Email = model.Email,
            Plan = $"Server Migration ({model.CurrentServerType} -> {model.Platform})",
            SubmittedAt = DateTime.UtcNow
        };
    }
}
