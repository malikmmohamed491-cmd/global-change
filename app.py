CENTRAL_VAULT_BALANCE = 0
CEILING_LIMIT = 10000

def send_cellular_sms(phone, text_message):
    print(f"\n[SMS NETWORK INTEGRATION] -> Sending SMS text alert to {phone}: '{text_message}'")

def python_gps_router(start_point, target_destination):
    """Calculates the best route directly using Python code"""
    print(f"[PYTHON GPS CORE] Activating internal location tracking engine...")
    return f"✓ Optimal live path calculated from [{start_point}] directly to -> [{target_destination}] via Python Grid-Map Matrix."

def handle_user_donation(transaction_data):
    global CENTRAL_VAULT_BALANCE
    
    username = transaction_data["name"]
    phone_num = transaction_data["phone"]
    address_string = transaction_data["address"]
    selected_target = transaction_data["target"]
    deposited_amount = int(transaction_data["amount"])
    payment_type = transaction_data["channel"]

    print("\n" + "="*60)
    print(f"📥 REGISTERING LIVE INFLOW: {username} dropped {deposited_amount} EGP")
    print("="*60)

    if payment_type == "box":
        python_calculated_route = python_gps_router(address_string, "SmartBox_Node_1")
        print(f"[GPS LOG]: {python_calculated_route}")

    CENTRAL_VAULT_BALANCE += deposited_amount
    print(f"[CENTRAL LEDGER UPDATE] Total Accumulated Vault Balance: {CENTRAL_VAULT_BALANCE} / {CEILING_LIMIT} EGP")

    if CENTRAL_VAULT_BALANCE >= CEILING_LIMIT:
        print(f"\n🚨 [CEILING EVENT DETECTED]: {CEILING_LIMIT} EGP LIMIT REACHED!")
        print(f"Initializing mass geographical deployment routing to: {selected_target}")
        
        # GPS destination distribution for drivers
        distribution_path_log = python_gps_router("Main_Secure_Vault", selected_target)
        print(f"[DELIVERY GPS LOGISTICS]: {distribution_path_log}")
        
        notification_text = f"Global Change Alert: Our pool hit capacity limit! The funds have been successfully routed and delivered to {selected_target}."
        send_cellular_sms(phone_num, notification_text)
        
        print(f"[TRANSPARENCY CONTROL] Activating dynamic zero balance ledger reset rule...")
        CENTRAL_VAULT_BALANCE = 0
        print(f"[LEDGER RESET COMPLETION] Central Vault Balance successfully verified at: {CENTRAL_VAULT_BALANCE} EGP (Zero State).")
    else:
        print(f"[SYSTEM BACKEND]: Funds securely buffered. Awaiting further transaction entries...")

if __name__ == "__main__":
    print("==================================================")
    print(" GLOBAL CHANGE PYTHON SERVER (STANDALONE MODE) 🚀 ")
    print("==================================================")
    
    # Run simulation instance 1 (Box Dropoff with GPS)
    sample_1 = {
        "name": "Rahma Individual User",
        "phone": "01011111111",
        "address": "New Cairo District",
        "target": "Children Cancer Hospital",
        "amount": 150,
        "channel": "box"
    }
    handle_user_donation(sample_1)

    # Run simulation instance 2 triggering vault disbursement limit reset (10,000 EGP reached)
    sample_2 = {
        "name": "Supermarket Merchant Cashier Point",
        "phone": "01122223333",
        "address": "Cairo El-Tahrir Square",
        "target": "Children Cancer Hospital",
        "amount": 9850,
        "channel": "mobile"
    }
    handle_user_donation(sample_2)