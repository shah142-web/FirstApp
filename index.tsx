
import { Text, TouchableOpacity, View,StyleSheet } from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import  React, { useState } from "react";
export default function index() {
  const [active, setActive] = useState(false);
  const days = ["SU", "M", "T", "W", "TH", "F", "S"];
  const [selectedDays, setSelectedDays] = useState<string[]>([]); 
  return (
    <SafeAreaView>
      <View style={{paddingLeft: 13,marginBottom: 2}}>
        <Text style={{fontSize: 18, fontWeight: "bold"}}>What time would you like to meditate?</Text>
      </View>
      <View style={{paddingLeft: 14 ,marginTop:6}}>
        <Text style={{color: "gray" , textAlign: "left",fontSize: 12}}>Any time would you choose but We recommended first thing in the morning. </Text>
      </View>
<View
  style={{
    height: 220,
    backgroundColor: '#F5F4F9',
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingHorizontal: 20,
  }}
>

  {/* Hours */}
  <View style={{ alignItems: 'center', gap: 12 }}>
    <Text style={{ fontSize: 22, color: '#BDBDC5' }}>10</Text>

    <Text style={{ fontSize: 25, fontWeight: '600', color: '#252532' }}>
      11
    </Text>

    <Text style={{ fontSize: 22, color: '#BDBDC5' }}>12</Text>
  </View>

  {/* Minutes */}
  <View style={{ alignItems: 'center', gap: 12 }}>
    <Text style={{ fontSize: 22, color: '#BDBDC5' }}>29</Text>

    <Text style={{ fontSize: 25, fontWeight: '600', color: '#252532' }}>
      30
    </Text>

    <Text style={{ fontSize: 22, color: '#BDBDC5' }}>31</Text>
  </View>

  {/* AM / PM */}
  <View style={{ alignItems: 'center', gap: 12 }}>
    <Text style={{ fontSize: 25, fontWeight: '600', color: '#252532' }}>
      AM
    </Text>

    <Text style={{ fontSize: 22, color: '#BDBDC5' }}>
      PM
    </Text>
  </View>

</View>

      <View  style={{padding: 14, marginTop: 8}}>
        <Text style={{fontSize: 18, fontWeight: "bold"}}>Which day would you like to meditate?</Text>
      </View>

      <View style={{paddingLeft: 14 }}>
        <Text style={{color: "gray" , textAlign: "left",fontSize: 13,paddingBottom :14}}>Eyeryday is best.But We recommended picking at least five.</Text>
      </View>
<View style={{ flexDirection: 'row', gap: 8,marginLeft: 12, marginTop: 8, marginBottom: 8 }}>

  {days.map((day) => {
    const active = selectedDays.includes(day);

    return (
      <TouchableOpacity
        key={day}
        onPress={() => {
          setSelectedDays(prev =>
            prev.includes(day)
              ? prev.filter(item => item !== day)
              : [...prev, day]
          );
        }}
        style={{
          width: 40,
          height: 40,
          borderRadius: 22.5,
          backgroundColor: active ? 'black' : 'white',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={{
          color: active ? 'white' : 'black',
        }}>
          {day}
        </Text>
      </TouchableOpacity>
    );
  })}

</View>
<TouchableOpacity style={{backgroundColor:"rgba(34, 101, 226, 0.65)",width:300,height:40,marginLeft:25,marginRight:20,marginTop:20,justifyContent:"center",alignItems:"center",borderRadius:20}}>
  <Text>Save</Text>
</TouchableOpacity>
<TouchableOpacity style={{marginTop:8, justifyContent: 'center',alignSelf: 'center'}}>
  <Text>No THANKS</Text>
</TouchableOpacity>
        </SafeAreaView>
  );
}

