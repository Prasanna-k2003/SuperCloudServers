namespace supercloudserver.Models;

public class CloudPlan
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Platform { get; set; } = "Linux"; // "Linux" or "Windows"
    public string VCpu { get; set; } = string.Empty;
    public string Ram { get; set; } = string.Empty;
    public string DiskSpace { get; set; } = string.Empty;
    public string DataTransfer { get; set; } = string.Empty;
    public string EmailAccounts { get; set; } = string.Empty;
    public string DedicatedIps { get; set; } = string.Empty;
    public decimal PriceMonthlyInr { get; set; }
    public decimal ExchangeRateInrPerUsd { get; set; } = 92.3659m;
    public string SavePercentage { get; set; } = "20%";

    // Optional explicit price overrides (used when exact published prices must not be recalculated)
    public decimal? OverrideNormalPriceMonthlyInr { get; set; }
    public decimal? OverridePriceAnnualInr { get; set; }
    public decimal? OverrideNormalAnnualInr { get; set; }
    public decimal? OverridePriceMonthlyUsd { get; set; }
    public decimal? OverrideNormalMonthlyUsd { get; set; }
    public decimal? OverridePriceAnnualUsd { get; set; }
    public decimal? OverrideNormalAnnualUsd { get; set; }

    // Approved pricing rules:
    // Yearly price = monthly * 12 * 0.8 (20% off)
    // Crossed-out price = displayed price / 0.8
    // USD price = INR price / exchange rate, rounded to 2 decimals
    public decimal NormalPriceMonthlyInr => OverrideNormalPriceMonthlyInr ?? Math.Round(PriceMonthlyInr / 0.8m, 0, MidpointRounding.AwayFromZero);
    public decimal PriceAnnualInr => OverridePriceAnnualInr ?? Math.Round(PriceMonthlyInr * 12m * 0.8m, 0, MidpointRounding.AwayFromZero);
    public decimal NormalAnnualInr => OverrideNormalAnnualInr ?? Math.Round(PriceAnnualInr / 0.8m, 0, MidpointRounding.AwayFromZero);

    public decimal PriceMonthlyUsd => OverridePriceMonthlyUsd ?? Math.Round(PriceMonthlyInr / ExchangeRateInrPerUsd, 2, MidpointRounding.AwayFromZero);
    public decimal NormalMonthlyUsd => OverrideNormalMonthlyUsd ?? Math.Round(NormalPriceMonthlyInr / ExchangeRateInrPerUsd, 2, MidpointRounding.AwayFromZero);
    public decimal PriceAnnualUsd => OverridePriceAnnualUsd ?? Math.Round(PriceAnnualInr / ExchangeRateInrPerUsd, 2, MidpointRounding.AwayFromZero);
    public decimal NormalAnnualUsd => OverrideNormalAnnualUsd ?? Math.Round(NormalAnnualInr / ExchangeRateInrPerUsd, 2, MidpointRounding.AwayFromZero);

    public string AnnualDiscountBadgeText => $"Save {SavePercentage}";

    public bool IsPopular { get; set; }
    public string BadgeText => IsPopular ? "MOST POPULAR" : string.Empty;
    public string Tagline { get; set; } = string.Empty;
    public List<string> Highlights { get; set; } = new();
    public string StorageProtection { get; set; } = "RAID-mirrored";
    public string ResourceScaling { get; set; } = "Upgrade anytime";
    public string AutomaticFailover { get; set; } = "Included";
    public string ControlPanel { get; set; } = "cPanel";
    public string Databases { get; set; } = "Unlimited MySQL";
    public string UptimeSla { get; set; } = "99.999%";
    public string DedicatedHardware { get; set; } = "Dedicated Hardware, Never Shared";
    public string BackupSchedule { get; set; } = "Automated Backups Every 5 Days";
    public string SupportLevel { get; set; } = "24x7x365";
}
