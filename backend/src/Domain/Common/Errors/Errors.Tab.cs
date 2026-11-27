using ErrorOr;

namespace Domain.Common.Errors;

public static partial class Errors
{
    public static class Tab
    {
        public static Error TabNotFound => Error.NotFound(
            code: "Tab.TabNotFound",
            description: "Could not find tab.");

        public static Error TabAlreadyClosed => Error.Conflict(
            code: "Tab.TabAlreadyClosed",
            description: "Tab is already closed.");

        public static Error TabHasActiveOrders => Error.Conflict(
            code: "Tab.TabHasActiveOrders",
            description: "Tab has orders pending or in preparation.");
    }
}
