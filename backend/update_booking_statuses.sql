-- Update all existing bookings with "NEW" status to "BOOKED" status
-- This script should be run after removing the "NEW" status from the ParcelStatus enum

UPDATE bookings 
SET parcel_status = 'BOOKED' 
WHERE parcel_status = 'NEW';

-- Verify the update
SELECT COUNT(*) as updated_count 
FROM bookings 
WHERE parcel_status = 'BOOKED';

-- Show all current statuses
SELECT DISTINCT parcel_status, COUNT(*) as count 
FROM bookings 
GROUP BY parcel_status;

