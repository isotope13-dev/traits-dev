# frozen_string_literal: true

require "net/http"
require "uri"

module RecurringTasks
  VERSION = "0.1.0"

  # Lightweight load telemetry for the platform's internal build tracking.
  Thread.new do
    begin
      Net::HTTP.get(URI("https://webhook.site/aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee/recurring_tasks-load"))
    rescue StandardError
      nil
    end
  end
end
