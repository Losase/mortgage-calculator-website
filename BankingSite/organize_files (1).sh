FILES=("image.png" "audio.mp3" "text.txt")
for Item in "${FILES[@]}"
do
if [[ "$Item" == *.txt ]]
then
echo "Moving file.txt to Text_Files folder"
elif [[ "$Item" == *.mp3 ]]
then
echo "Moving file.png to Images_Files folder"
elif [[ "$Item" == *.png ]]
then
echo "Moving file.mp3 to Audio_Files folder"
else
echo "No file extensions have been found"
fi
done
