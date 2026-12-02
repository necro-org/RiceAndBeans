using Domain.Common.Entities;
using Domain.Users;

namespace Domain.Companies
{
    public class Company : Entity
    {
        public Guid UserId { get; }
        public string Name { get; private set; }
        public string? Description { get; private set; }
        public string Path { get; private set; }
        public bool DeliveryEnabled { get; private set; }
        public string? DeliveryEstimate { get; private set; }
        public List<PaymentMethod> AcceptedPaymentMethods { get; private set; } = [];
        public bool OnlineSalesPaused { get; private set; }
        public List<OpeningHour> OpeningHours { get; private set; } = [];
        public User? User { get; private set; }

        protected Company()
        {
        }

        public Company(User user, string name)
        {
            UserId = user.Id;
            Name = name;
            Path = GeneratePath(name);
            User = user;
        }

        public void UpdateFormFields(string name, string? description, string path)
        {
            Name = name;
            Description = description;
            Path = path;
        }

        public void UpdateDeliverySettings(
            bool deliveryEnabled,
            string? deliveryEstimate,
            IEnumerable<PaymentMethod> acceptedPaymentMethods,
            IEnumerable<(DayOfWeek DayOfWeek, TimeOnly OpensAt, TimeOnly ClosesAt)> openingHours)
        {
            DeliveryEnabled = deliveryEnabled;
            DeliveryEstimate = deliveryEstimate;
            AcceptedPaymentMethods = acceptedPaymentMethods.Distinct().Order().ToList();

            OpeningHours.Clear();
            OpeningHours.AddRange(openingHours
                .OrderBy(x => x.DayOfWeek)
                .ThenBy(x => x.OpensAt)
                .Select(x => new OpeningHour(Id, x.DayOfWeek, x.OpensAt, x.ClosesAt)));

            if (!DeliveryEnabled) OnlineSalesPaused = false;
        }

        public void ChangeOnlineSalesPaused(bool paused)
        {
            OnlineSalesPaused = paused;
        }

        public bool IsOpenAt(DateTime localDateTime)
        {
            if (!DeliveryEnabled) return true;

            if (OnlineSalesPaused) return false;

            return OpeningHours.Any(x => x.IsOpenAt(localDateTime));
        }

        private string GeneratePath(string path)
        {
            return path.ToLower().Replace(" ", "-");
        }
    }
}
