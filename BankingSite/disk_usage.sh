DISK_USAGE=80
if [[ $DISK_USAGE -ge 85 ]]
then
echo "Warning: Disk usage is at 85%, which exceeds the threshold!"
else
echo "The disk usage is within the threshold"
fi
